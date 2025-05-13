// components/DropdownComponent.tsx
import React, { useState } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import { colors } from '../assets/constants/theme'; 

interface DropdownProps {
  data: { label: string; value: string }[];
  value: string;
  setValue: (value: string) => void;
  placeholder?: string;
}

const CategoryDropdown: React.FC<DropdownProps> = ({ data, value, setValue, placeholder }) => {
  const [isFocus, setIsFocus] = useState(false);

  return (
    <View>
      <Dropdown
        style={[styles.input, isFocus && { borderColor: 'blue' }]}
  placeholderStyle={styles.placeholderStyle}
  selectedTextStyle={[styles.selectedTextStyle, !value && styles.placeholderStyle]}
        iconStyle={styles.iconStyle}
        data={data}
        maxHeight={300}
        labelField="label"
        valueField="value"
        placeholder={!isFocus ? placeholder || 'Select' : '...'}
        searchPlaceholder="Search..."
        value={value}
        onFocus={() => setIsFocus(true)}
        onBlur={() => setIsFocus(false)}
        onChange={(item) => {
          setValue(item.value);
          setIsFocus(false);
        }}
        renderItem={(item) => (
          <View style={styles.dropdownItem}>
            <Text style={styles.dropdownItemText}>{item.label}</Text>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  input: {
    height: 40,
    backgroundColor: colors.textLighter,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 12,
    paddingHorizontal: 8,
  },
  placeholderStyle: {
    fontSize: 16,
    color:colors.primary
  },
  selectedTextStyle: {
    fontSize: 16,
    color:colors.primary
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
  dropdownItem: {
    backgroundColor: colors.textLighter,
    padding: 10,
  },
  dropdownItemText: {
    color: colors.primary,
    fontSize: 16,
  },
});

export default CategoryDropdown;
