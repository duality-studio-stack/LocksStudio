import React from 'react';
import { TextInput, TextInputProps, View, Text } from 'react-native';
import { theme } from '@/constants/theme';

interface InputProps extends TextInputProps {
  label?: string;
  icon?: React.ReactNode;
  containerClassName?: string;
}

export function Input({ label, icon, containerClassName, ...props }: InputProps) {
  return (
    <View className={`mb-4 w-full ${containerClassName || ''}`}>
      {label && (
        <Text className="text-[13px] font-bold text-text-secondary mb-1.5">
          {label}
        </Text>
      )}
      <View
        className={`flex-row items-center border-[1.5px] border-border-light rounded-pill bg-surface px-4 py-3.5 
        ${icon ? 'pl-4' : 'pl-4'}`}
      >
        {icon && <View className="mr-3">{icon}</View>}
        <TextInput
          className="flex-1 font-body text-[15px] text-text-primary"
          placeholderTextColor={theme.colors.textDisabled}
          {...props}
        />
      </View>
    </View>
  );
}
