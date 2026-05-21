export { WECHAT_APP_ID } from './wechat';

export const GENDER_OPTIONS = [
  { label: '未知', value: 0 },
  { label: '男', value: 1 },
  { label: '女', value: 2 },
];

export const MEAL_TIMING_OPTIONS = ['餐前', '餐后', '随餐'];

export const ORDER_CATEGORIES = ['饮食建议', '复诊要求', '康复锻炼', '其他'];

export const REMINDER_TYPES = [
  { label: '用药', value: 'medication' },
  { label: '检查', value: 'checkup' },
  { label: '复诊', value: 'followup' },
  { label: '自定义', value: 'custom' },
];

export const REPEAT_TYPES = [
  { label: '单次', value: 'once' },
  { label: '每天', value: 'daily' },
  { label: '每周', value: 'weekly' },
  { label: '每月', value: 'monthly' },
];

export const PHASE_LABELS: Record<string, string> = {
  advance_day: '提前一天',
  advance_hour: '提前一小时',
  on_time: '到点提醒',
  retry: '再次提醒',
  care_family: '家人关怀',
};

export const STORAGE_KEYS = {
  TOKEN: 'medinote_token',
  USER: 'medinote_user',
  PATIENT_ID: 'medinote_current_patient_id',
};
