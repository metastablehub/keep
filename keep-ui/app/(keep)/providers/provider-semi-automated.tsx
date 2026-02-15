import useSWR from "swr";
import { Provider } from "@/shared/api/providers";
import { CopyBlock, a11yLight } from "react-code-blocks";
import Image from "next/image";
import { ArrowLongRightIcon } from "@heroicons/react/24/outline";
import { useApi } from "@/shared/lib/hooks/useApi";
import { DynamicImageProviderIcon } from "@/components/ui";
import { MarkdownHTML } from "@/shared/ui/MarkdownHTML/MarkdownHTML";

interface WebhookSettings {
  webhookDescription: string;
  webhookTemplate: string;
  webhookMarkdown: string;
}

interface Props {
  provider: Provider;
}

export const ProviderSemiAutomated = ({ provider }: Props) => {
  const api = useApi();
  const uri = provider.installed
    ? `/providers/${provider.type}/webhook?provider_id=${provider.id}`
    : `/providers/${provider.type}/webhook`;
  const { data, error, isLoading } = useSWR<WebhookSettings>(
    uri,
    (url: string) => api.get(url)
  );

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  const settings = {
    theme: { ...a11yLight },
    customStyle: {
      backgroundColor: "white",
      color: "orange",
      maxHeight: "200px",
      overflow: "scroll",
    },
    language: "yaml",
    text: data!.webhookTemplate,
    codeBlock: true,
  };

  const isMultiline = data!.webhookDescription.includes("\n");
  const descriptionLines = data!.webhookDescription.split("\n");
  const settingsNotEmpty = settings.text.trim().length > 0;
  const webhookMarkdown = data!.webhookMarkdown;
  return (
    <div className="my-2.5">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-50">
        Push alerts from{" "}
        {provider.type.charAt(0).toLocaleUpperCase() +
          provider.display_name.slice(1)}
      </h3>
      <div className="flex">
        <DynamicImageProviderIcon
          src={`/icons/${provider.type}-icon.png`}
          width={64}
          height={55}
          alt={provider.type}
          className="mt-5 mb-9 mr-2.5"
        />
        <ArrowLongRightIcon className="size-5 text-orange-500" />
        <Image
          src={`/keep.png`}
          width={55}
          height={64}
          alt={provider.type}
          className="mt-5 mb-9 ml-2.5"
        />
      </div>
      <p className="text-gray-500 dark:text-gray-400">
        Seamlessly push alerts without actively connecting{" "}
        {provider.display_name}
      </p>
      {isMultiline ? (
        descriptionLines.map((line, index) => (
          <p key={index} className="my-2.5 text-sm text-gray-500 dark:text-gray-500 whitespace-pre-wrap">
            {line}
          </p>
        ))
      ) : (
        <p className="my-2.5 text-sm text-gray-500 dark:text-gray-500 text-wrap">
          {data!.webhookDescription}
        </p>
      )}
      {settingsNotEmpty && <CopyBlock {...settings} />}
      {webhookMarkdown && (
        <div className="prose text-wrap">
          <MarkdownHTML>{webhookMarkdown}</MarkdownHTML>
        </div>
      )}
    </div>
  );
};
