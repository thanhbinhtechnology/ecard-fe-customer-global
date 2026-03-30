'use client';

import type { FC } from 'react';
import { ETemplateComponentFieldType } from '@/enums/template.enum';
import type { FormFieldProps } from './types';
import { TextField } from './TextField';
import { TextAreaField } from './TextAreaField';
import { ImageField } from './ImageField';
import { ImagesField } from './ImagesField';
import { NumberField } from './NumberField';
import { ColorField } from './ColorField';
import { DateField } from './DateField';
import { DateTimeField } from './DateTimeField';
import { TimeField } from './TimeField';
import { EventField } from './EventField';

export type { FormFieldProps } from './types';

export const FIELD_COMPONENTS: Record<ETemplateComponentFieldType, FC<FormFieldProps<any>>> = {
  [ETemplateComponentFieldType.TEXT]: TextField,
  [ETemplateComponentFieldType.TEXTAREA]: TextAreaField,
  [ETemplateComponentFieldType.IMAGE]: ImageField,
  [ETemplateComponentFieldType.IMAGES]: ImagesField,
  [ETemplateComponentFieldType.NUMBER]: NumberField,
  [ETemplateComponentFieldType.COLOR]: ColorField,
  [ETemplateComponentFieldType.DATE]: DateField,
  [ETemplateComponentFieldType.DATE_TIME]: DateTimeField,
  [ETemplateComponentFieldType.TIME]: TimeField,
  [ETemplateComponentFieldType.EVENT]: EventField,
};
