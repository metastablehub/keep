export function EmptyBuilderState() {
  return (
    <div className="flex flex-col h-full justify-center items-center">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-50">Please start by loading or creating a new workflow</h3>
      <p className="text-sm text-gray-500 dark:text-gray-500">
        Load YAML or use the &quot;New&quot; button from the top right menu
      </p>
    </div>
  );
}
