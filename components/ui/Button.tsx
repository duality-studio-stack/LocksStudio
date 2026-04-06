import React from 'react';
import { Text, PressableProps, StyleSheet } from 'react-native';
import { MotiPressable } from 'moti/interactions';
import * as Haptics from 'expo-haptics';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'cta';
type ButtonSize = 'default' | 'sm' | 'icon';

interface ButtonProps extends PressableProps {
  title?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  children?: React.ReactNode;
}

export function Button({
  title,
  variant = 'primary',
  size = 'default',
  children,
  onPress,
  onFocus,
  onBlur,
  onPressIn,
  onPressOut,
  onLongPress,
  ...props
}: ButtonProps) {
  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (onPress) onPress(undefined as any);
  };

  const getContainerClasses = () => {
    let base = "flex-row items-center justify-center rounded-pill ";
    
    // Size
    if (size === 'default') base += "py-3.5 px-7 ";
    else if (size === 'sm') base += "py-2 px-4 ";
    else if (size === 'icon') base += "w-12 h-12 p-0 ";
    
    // Variant
    if (variant === 'primary') base += "bg-brun-dore ";
    else if (variant === 'secondary') base += "bg-transparent border-2 border-brun-dore ";
    else if (variant === 'ghost') base += "bg-transparent py-3.5 px-5 ";
    else if (variant === 'cta') base += "bg-ebene py-4 px-8 ";
    
    return base;
  };

  const getTextClasses = () => {
    let base = "font-display font-bold ";
    
    // Size
    if (size === 'default') base += "text-[15px] ";
    else if (size === 'sm') base += "text-[13px] ";
    else if (size === 'icon') base += "text-[16px] ";
    
    // Variant
    if (variant === 'primary' || variant === 'cta') base += "text-white ";
    else if (variant === 'secondary') base += "text-brun-dore ";
    else if (variant === 'ghost') base += "text-brun-chaud ";
    
    return base;
  };

  return (
    <MotiPressable
      onPress={handlePress}
      animate={({ pressed }) => {
        'worklet';
        return {
          scale: pressed ? 0.95 : 1,
          opacity: pressed && variant === 'ghost' ? 0.7 : 1,
        }
      }}
      transition={{
        type: 'spring',
        damping: 10,
        stiffness: 250,
      }}
      className={getContainerClasses()}
      {...(props as any)}
    >
      {title ? <Text className={getTextClasses()}>{title}</Text> : null}
      {children}
    </MotiPressable>
  );
}
