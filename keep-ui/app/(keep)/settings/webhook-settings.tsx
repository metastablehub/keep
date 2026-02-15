"use client";

import { useState } from "react";
import { PlayIcon, ClipboardDocumentIcon } from "@heroicons/react/24/outline";
import {
  Button,
  Card,
  Callout,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/tremor-raw";
import Loading from "@/app/(keep)/loading";
import { useRouter } from "next/navigation";
import useSWR from "swr";
import { v4 as uuidv4 } from "uuid";
import { ExclamationCircleIcon } from "@heroicons/react/24/outline";
import { useApi } from "@/shared/lib/hooks/useApi";
import { useConfig } from "@/utils/hooks/useConfig";
import { PageSubtitle, showErrorToast, showSuccessToast } from "@/shared/ui";
import { PageTitle } from "@/shared/ui";
import { MonacoEditor } from "@/shared/ui";
import { Link } from "@/components/ui/Link";
import { DOCS_CLIPBOARD_COPY_ERROR_PATH } from "@/shared/constants";

interface Webhook {
  webhookApi: string;
  apiKey: string;
  modelSchema: any;
}

interface Props {
  selectedTab: string;
}

export default function WebhookSettings({ selectedTab }: Props) {
  const [codeTabIndex, setCodeTabIndex] = useState<number>(0);

  const api = useApi();
  const { data: config } = useConfig();

  const { data, error, isLoading } = useSWR<Webhook>(
    api.isReady() && selectedTab === "webhook" ? `/settings/webhook` : null,
    (url) => api.get(url),
    { revalidateOnFocus: false }
  );
  const router = useRouter();

  if (error)
    return (
      <Callout
        className="mt-4"
        title="Error"
        icon={ExclamationCircleIcon}
        variant="error"
      >
        Failed to load webhook settings.
        <br></br>
        <br></br>
        {error.message}
      </Callout>
    );

  if (!data || isLoading) return <Loading />;

  const [example] = data.modelSchema.examples;

  const exampleJson = JSON.stringify(
    {
      ...example,
      lastReceived: new Date().toISOString(),
      id: uuidv4(),
      fingerprint: uuidv4(),
    },
    null,
    2
  );

  const code = `curl --location '${data.webhookApi}' \\
  --header 'Content-Type: application/json' \\
  --header 'Accept: application/json' \\
  --header 'X-API-KEY: ${data.apiKey}' \\
  --data '${exampleJson}'`;

  const languages = [
    { title: "Bash", language: "shell", code: code },
    {
      title: "Python",
      language: "python",
      code: `import requests

response = requests.post("${data.webhookApi}",
headers={
  "Content-Type": "application/json",
  "Accept": "application/json",
  "X-API-KEY": "${data.apiKey}"
},
data="""${exampleJson}""")
      `,
    },
    {
      title: "Node",
      language: "javascript",
      code: `const https = require('https');
const { URL } = require('url');

const url = new URL('${data.webhookApi}');
const data = JSON.stringify(${exampleJson});

const options = {
  hostname: url.hostname,
  port: 443,
  path: url.pathname,
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'X-API-KEY': '${data.apiKey}',
    'Content-Length': data.length
  }
};

const req = https.request(options, (res) => {
  console.log(\`statusCode: $\{res.statusCode}\`);

  res.on('data', (d) => {
    process.stdout.write(d);
  });
});

req.on('error', (error) => {
  console.error(error);
});

req.write(data);
req.end();
    `,
    },
  ] as const;

  const tryNow = async () => {
    const requestOptions: RequestInit = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "X-API-KEY": data.apiKey,
      },
      body: exampleJson,
    };

    const resp = await fetch(data.webhookApi, requestOptions);
    if (resp.ok) {
      router.push("/alerts/feed");
    } else {
      showErrorToast(resp, "Something went wrong! Please try again.");
    }
  };

  const onCopyCode = async () => {
    const currentCode = languages.at(codeTabIndex);
    if (currentCode === undefined) {
      return;
    }

    try {
      await navigator.clipboard.writeText(currentCode.code);
      showSuccessToast("Code copied to clipboard!");
    } catch (err) {
      showErrorToast(
        err,
        <p>
          Failed to copy code. Please check your browser permissions.{" "}
          <Link
            target="_blank"
            href={`${config?.KEEP_DOCS_URL}${DOCS_CLIPBOARD_COPY_ERROR_PATH}`}
          >
            Learn more
          </Link>
        </p>
      );
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <header>
        <PageTitle>Webhook Settings</PageTitle>
        <PageSubtitle>View your tenant webhook settings</PageSubtitle>
      </header>
      <Card>
        <div className="flex divide-x">
          <div className="flex-1 basis-4/12 pr-2 flex flex-col gap-y-2">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-50">
              URL: {data.webhookApi}
            </h3>
            <p className="text-gray-500 dark:text-gray-400">API Key: {data.apiKey}</p>
            <div>
              <Button
                icon={PlayIcon}
                onClick={tryNow}
                id="tooltip-select-0"
              >
                Click to create an example Alert
              </Button>
            </div>
          </div>
          <Tabs
            value={String(codeTabIndex)}
            onValueChange={(v) => setCodeTabIndex(Number(v))}
            className="flex-1 basis-8/12 min-w-0 pl-2"
          >
            <div className="flex justify-between items-center">
              <TabsList className="ml-6">
                {languages.map(({ title }, i) => (
                  <TabsTrigger key={title} value={String(i)}>
                    {title}
                  </TabsTrigger>
                ))}
              </TabsList>
              <Button
                icon={ClipboardDocumentIcon}
                size="xs"
                onClick={onCopyCode}
              >
                Copy code
              </Button>
            </div>
            <div className="mt-2">
              {languages.map(({ title, language, code }, i) => (
                <TabsContent key={title} value={String(i)} className="mt-0">
                  <div className="h-[calc(100vh-20rem)]">
                    <MonacoEditor
                      value={code}
                      language={language}
                      theme="vs-light"
                      options={{
                        readOnly: true,
                        minimap: { enabled: false },
                        scrollBeyondLastLine: false,
                        fontSize: 12,
                        lineNumbers: "off",
                        folding: true,
                        wordWrap: "on",
                      }}
                    />
                  </div>
                </TabsContent>
              ))}
            </div>
          </Tabs>
        </div>
      </Card>
    </div>
  );
}
