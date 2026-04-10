import React, { useState } from 'react';
import { View } from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function Select() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(null);
  const [items, setItems] = useState([
    { label: 'Активные', value: 'active' },
    { label: 'Завершенные', value: 'passed' },
  ]);

  return (
    <View style={{ marginTop: 20 }}>
      <DropDownPicker
        open={open}
        value={value}
        items={items}
        setOpen={setOpen}
        setValue={setValue}
        setItems={setItems}
        placeholder="Все статусы"
        style={{
          backgroundColor: '#0B0E12',
          borderWidth: 0,
          paddingVertical: 15,
          paddingHorizontal: 15,
        }}
        dropDownContainerStyle={{
          backgroundColor: '#0B0E12',
          borderWidth: 0,
        }}
        textStyle={{
          color: 'white',
          fontSize: 15,
        }}
        ArrowUpIconComponent={() => <Icon name="keyboard-arrow-up" size={24} color="white" />}
        ArrowDownIconComponent={() => <Icon name="keyboard-arrow-down" size={24} color="white" />}
      />
    </View>
  );
}
