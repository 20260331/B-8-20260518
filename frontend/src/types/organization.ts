/**
 * Organization type definitions
 * Matches backend API schemas
 */

export interface Organization {
  organizationId?: number;
  organizationName?: string;
  secondName?: string;
  organizationCode?: string;
  registerNumber?: string;
  unitId?: string;
  legalRepresentative?: string;
  chargeRepresentative?: string;
  telNum?: string;
  provinceCode?: string;
  provinceName?: string;
  cityCode?: string;
  cityName?: string;
  districtCode?: string;
  districtName?: string;
  areaName?: string;
  address?: string;
  postcode?: string;
  categoryId?: string;
  levelId?: string;
  grade?: string;
  passCode?: string;
  passDate?: string;
  beginDate?: string;
  endDate?: string;
  internetPermit?: number;
  introduction?: string;
  status?: string;
  deptId?: number;
  createBy?: string;
  createTime?: string;
  updateBy?: string;
  updateTime?: string;
}

export interface ApiResponse<T = unknown> {
  code: number;
  message: string;
  data: T;
}

export interface SelectOption {
  value: string;
  label: string;
}

// Dictionary data for select fields
export const CATEGORY_OPTIONS: SelectOption[] = [
  { value: 'CAT001', label: '综合医院' },
  { value: 'CAT002', label: '专科医院' },
  { value: 'CAT003', label: '社区卫生服务中心' },
  { value: 'CAT004', label: '乡镇卫生院' },
  { value: 'CAT005', label: '门诊部' },
  { value: 'CAT006', label: '诊所' },
];

export const LEVEL_OPTIONS: SelectOption[] = [
  { value: 'LEVEL001', label: '三级医院' },
  { value: 'LEVEL002', label: '二级医院' },
  { value: 'LEVEL003', label: '一级医院' },
  { value: 'LEVEL004', label: '未定级' },
];

export const GRADE_OPTIONS: SelectOption[] = [
  { value: '三级甲等', label: '三级甲等' },
  { value: '三级乙等', label: '三级乙等' },
  { value: '三级丙等', label: '三级丙等' },
  { value: '二级甲等', label: '二级甲等' },
  { value: '二级乙等', label: '二级乙等' },
  { value: '二级丙等', label: '二级丙等' },
  { value: '一级甲等', label: '一级甲等' },
  { value: '一级乙等', label: '一级乙等' },
  { value: '一级丙等', label: '一级丙等' },
  { value: '未定等', label: '未定等' },
];

export const STATUS_OPTIONS: SelectOption[] = [
  { value: '1', label: '待审批' },
  { value: '2', label: '审批通过' },
  { value: '3', label: '审批驳回' },
];

// Province/City/District mock data
export const PROVINCE_OPTIONS: SelectOption[] = [
  { value: '110000', label: '北京市' },
  { value: '120000', label: '天津市' },
  { value: '130000', label: '河北省' },
  { value: '310000', label: '上海市' },
  { value: '320000', label: '江苏省' },
  { value: '330000', label: '浙江省' },
  { value: '440000', label: '广东省' },
  { value: '510000', label: '四川省' },
];

export const CITY_OPTIONS: Record<string, SelectOption[]> = {
  '110000': [{ value: '110100', label: '北京市' }],
  '120000': [{ value: '120100', label: '天津市' }],
  '130000': [
    { value: '130100', label: '石家庄市' },
    { value: '130200', label: '唐山市' },
    { value: '130300', label: '秦皇岛市' },
  ],
  '310000': [{ value: '310100', label: '上海市' }],
  '320000': [
    { value: '320100', label: '南京市' },
    { value: '320200', label: '无锡市' },
    { value: '320300', label: '徐州市' },
    { value: '320400', label: '常州市' },
    { value: '320500', label: '苏州市' },
  ],
  '330000': [
    { value: '330100', label: '杭州市' },
    { value: '330200', label: '宁波市' },
    { value: '330300', label: '温州市' },
  ],
  '440000': [
    { value: '440100', label: '广州市' },
    { value: '440300', label: '深圳市' },
    { value: '440400', label: '珠海市' },
  ],
  '510000': [
    { value: '510100', label: '成都市' },
    { value: '510300', label: '自贡市' },
  ],
};

export const DISTRICT_OPTIONS: Record<string, SelectOption[]> = {
  '110100': [
    { value: '110101', label: '东城区' },
    { value: '110102', label: '西城区' },
    { value: '110105', label: '朝阳区' },
    { value: '110106', label: '丰台区' },
    { value: '110108', label: '海淀区' },
  ],
  '310100': [
    { value: '310101', label: '黄浦区' },
    { value: '310104', label: '徐汇区' },
    { value: '310105', label: '长宁区' },
    { value: '310106', label: '静安区' },
    { value: '310107', label: '普陀区' },
  ],
  '320100': [
    { value: '320102', label: '玄武区' },
    { value: '320104', label: '秦淮区' },
    { value: '320105', label: '建邺区' },
    { value: '320106', label: '鼓楼区' },
  ],
  '330100': [
    { value: '330102', label: '上城区' },
    { value: '330105', label: '拱墅区' },
    { value: '330106', label: '西湖区' },
  ],
  '440100': [
    { value: '440103', label: '荔湾区' },
    { value: '440104', label: '越秀区' },
    { value: '440105', label: '海珠区' },
    { value: '440106', label: '天河区' },
  ],
  '440300': [
    { value: '440303', label: '罗湖区' },
    { value: '440304', label: '福田区' },
    { value: '440305', label: '南山区' },
  ],
};
