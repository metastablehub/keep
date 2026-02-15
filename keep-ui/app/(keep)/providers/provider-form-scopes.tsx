import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Badge,
  Button,
  Callout,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
} from "@/components/tremor-raw";
import { Provider } from "@/shared/api/providers";
import {
  ArrowPathIcon,
  QuestionMarkCircleIcon,
} from "@heroicons/react/24/outline";
import "./provider-form-scopes.css";

const ProviderFormScopes = ({
  provider,
  validatedScopes,
  refreshLoading,
  onRevalidate,
}: {
  provider: Provider;
  validatedScopes: { [key: string]: string | boolean };
  refreshLoading: boolean;
  onRevalidate: () => void;
}) => {
  var invalidScopesPresent = Object.values(validatedScopes).some(
    (scope) => scope !== true && scope !== undefined
  );
  return (
    <Accordion type="single" collapsible defaultValue="scopes" className="mb-5">
      <AccordionItem value="scopes">
        <AccordionTrigger>Scopes</AccordionTrigger>
        <AccordionContent className="overflow-hidden">
        {provider.installed && (
          <Button
            size="xs"
            onClick={onRevalidate}
            variant="secondary"
            isLoading={refreshLoading}
          >
            <ArrowPathIcon className="size-4 mr-1" aria-hidden="true" />
            Validate Scopes
          </Button>
        )}
        {provider.installed && invalidScopesPresent && (
          <Callout
            title="Installed With Missing Scopes"
            className="mt-5"
            variant="neutral"
          >
            Provider is installed. Ignore missing scopes if you don&apos;t need
            related features.
          </Callout>
        )}
        <Table className="mt-5">
          <TableHead>
            <TableRow>
              <TableHeaderCell>Name</TableHeaderCell>
              <TableHeaderCell>Last Status</TableHeaderCell>
              <TableHeaderCell>Description</TableHeaderCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {
              // provider.scopes! is because we validates scopes exists in the parent component
              provider.scopes!.map((scope) => {
                let isScopeString =
                  typeof validatedScopes[scope.name] === "string";
                let isScopeLong = false;

                if (isScopeString) {
                  isScopeLong =
                    validatedScopes[scope.name].toString().length > 100;
                }
                return (
                  <TableRow key={scope.name}>
                    <TableCell>
                      {scope.name}
                      {scope.mandatory ? (
                        <span className="text-red-400">*</span>
                      ) : null}
                      {scope.mandatory_for_webhook ? (
                        <span className="text-orange-300">*</span>
                      ) : null}
                    </TableCell>
                    <TableCell id="scope-badge">
                      <Badge
                        variant={
                          validatedScopes[scope.name] === true // scope is tested and valid
                            ? "success"
                            : validatedScopes[scope.name] === undefined // scope was not tested
                            ? "neutral"
                            : "error" // scope was tested and is a string, meaning it has an error
                        }
                        className={`truncate ${
                          isScopeLong ? "max-w-lg" : "max-w-xs"
                        }`}
                      >
                        {validatedScopes[scope.name] === true
                          ? "Valid"
                          : validatedScopes[scope.name] === undefined
                          ? "Not checked"
                          : validatedScopes[scope.name]}
                      </Badge>
                    </TableCell>
                    <TableCell title={scope.description} className="max-w-xs">
                      <div className="flex items-center break-words whitespace-normal">
                        {scope.description}
                        {scope.mandatory_for_webhook ? (
                          <QuestionMarkCircleIcon
                            className="size-5 text-gray-500 ml-1"
                            title="Mandatory for webhook installation"
                          />
                        ) : null}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })
            }
          </TableBody>
        </Table>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default ProviderFormScopes;
