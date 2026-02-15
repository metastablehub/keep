import React from "react";
import CreatableSelect from "react-select/creatable";
import { components, Props as SelectProps, GroupBase, StylesConfig } from "react-select";
import { Badge } from "@/components/tremor-raw";

type OptionType = { value: string; label: string };

const customStyles: StylesConfig<OptionType, true> = {
  control: (provided: any, state: any) => ({
    ...provided,
    borderColor: state.isFocused ? '#3b82f6' : '#ccc',
    '&:hover': {
      borderColor: '#3b82f6',
    },
    boxShadow: state.isFocused ? '0 0 0 1px #3b82f6' : null,
    backgroundColor: 'transparent',
  }),
  option: (provided: any, state: any) => ({
    ...provided,
    backgroundColor: state.isSelected ? '#3b82f6' : state.isFocused ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
    color: state.isSelected ? 'white' : 'black',
    '&:hover': {
      backgroundColor: 'rgba(59, 130, 246, 0.3)',
    },
  }),
  multiValue: (provided: any) => ({
    ...provided,
    backgroundColor: 'default',  // Default background color for multi-value selections
  }),
  multiValueLabel: (provided: any) => ({
    ...provided,
    color: 'black',
  }),
  multiValueRemove: (provided: any) => ({
    ...provided,
    color: '#3b82f6',
    '&:hover': {
      backgroundColor: '#3b82f6',
      color: 'white',
    },
  }),
  menuPortal: (base: any) => ({
    ...base,
    zIndex: 9999, // Ensure the menu appears on top of the modal
  }),
  menu: (provided: any) => ({
    ...provided,
    zIndex: 9999, // Ensure the menu appears on top of the modal
  }),
};

type CustomSelectProps = SelectProps<OptionType, true, GroupBase<OptionType>> & {
  components?: {
    Option?: typeof components.Option;
    MultiValue?: typeof components.MultiValue;
  };
};

const customComponents: CustomSelectProps['components'] = {
  Option: ({ children, ...props }) => (
    <components.Option {...props}>
      <Badge variant="warning" size="sm">
        {children}
      </Badge>
    </components.Option>
  ),
  MultiValue: ({ children, ...props }) => (
    <components.MultiValue {...props}>
      <Badge variant="warning" size="sm">
        {children}
      </Badge>
    </components.MultiValue>
  ),
};

type CreatableMultiSelectProps = SelectProps<OptionType, true, GroupBase<OptionType>> & {
  onCreateOption?: (inputValue: string) => void;
};

const CreatableMultiSelect: React.FC<CreatableMultiSelectProps> = ({ value, onChange, onCreateOption, options, placeholder }) => (
  <CreatableSelect
    isMulti
    value={value}
    onChange={onChange}
    onCreateOption={onCreateOption}
    options={options}
    placeholder={placeholder}
    styles={customStyles}
    components={customComponents}
    menuPortalTarget={document.body} // Render the menu in a portal
    menuPosition="fixed"
  />
);

export default CreatableMultiSelect;
