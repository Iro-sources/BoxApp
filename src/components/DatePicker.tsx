import React, { useState } from 'react';
import { View, Text, Button } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

interface DatePickerProps {
  value: Date;
  onChange: (date: Date) => void;
}

const DatePicker: React.FC<DatePickerProps> = ({ value, onChange }) => {
  const [show, setShow] = useState(false);

  const showDatepicker = () => {
    setShow(true);
  };

  const onDateChange = (event: any, selectedDate: Date | undefined) => {
    const currentDate = selectedDate || value;
    setShow(false);
    onChange(currentDate);
  };

  return (
    <View>
      <Button onPress={showDatepicker} title="Select Date" />
      {show && (
        <DateTimePicker
          testID="dateTimePicker"
          value={value}
          mode="date"
          display="default"
          onChange={onDateChange}
        />
      )}
      <Text>{`Selected Date: ${value.toDateString()}`}</Text>
    </View>
  );
};

export default DatePicker;
