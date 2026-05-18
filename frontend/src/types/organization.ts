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
  '120100': [
    { value: '120101', label: '和平区' },
    { value: '120102', label: '河东区' },
    { value: '120103', label: '河西区' },
    { value: '120104', label: '南开区' },
    { value: '120105', label: '河北区' },
    { value: '120106', label: '红桥区' },
  ],
  '130100': [
    { value: '130102', label: '长安区' },
    { value: '130104', label: '桥西区' },
    { value: '130105', label: '新华区' },
    { value: '130107', label: '井陉矿区' },
    { value: '130108', label: '裕华区' },
  ],
  '130200': [
    { value: '130202', label: '路南区' },
    { value: '130203', label: '路北区' },
    { value: '130204', label: '古冶区' },
    { value: '130205', label: '开平区' },
    { value: '130207', label: '丰南区' },
  ],
  '130300': [
    { value: '130302', label: '海港区' },
    { value: '130303', label: '山海关区' },
    { value: '130304', label: '北戴河区' },
    { value: '130306', label: '抚宁区' },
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
  '320200': [
    { value: '320205', label: '锡山区' },
    { value: '320206', label: '惠山区' },
    { value: '320211', label: '滨湖区' },
    { value: '320213', label: '梁溪区' },
    { value: '320214', label: '新吴区' },
  ],
  '320300': [
    { value: '320302', label: '鼓楼区' },
    { value: '320303', label: '云龙区' },
    { value: '320305', label: '贾汪区' },
    { value: '320311', label: '泉山区' },
    { value: '320312', label: '铜山区' },
  ],
  '320400': [
    { value: '320402', label: '天宁区' },
    { value: '320404', label: '钟楼区' },
    { value: '320411', label: '新北区' },
    { value: '320412', label: '武进区' },
    { value: '320413', label: '金坛区' },
  ],
  '320500': [
    { value: '320505', label: '虎丘区' },
    { value: '320506', label: '吴中区' },
    { value: '320507', label: '相城区' },
    { value: '320508', label: '姑苏区' },
    { value: '320509', label: '吴江区' },
  ],
  '330100': [
    { value: '330102', label: '上城区' },
    { value: '330105', label: '拱墅区' },
    { value: '330106', label: '西湖区' },
  ],
  '330200': [
    { value: '330203', label: '海曙区' },
    { value: '330205', label: '江北区' },
    { value: '330206', label: '北仑区' },
    { value: '330211', label: '镇海区' },
    { value: '330212', label: '鄞州区' },
  ],
  '330300': [
    { value: '330302', label: '鹿城区' },
    { value: '330303', label: '龙湾区' },
    { value: '330304', label: '瓯海区' },
    { value: '330305', label: '洞头区' },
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
  '440400': [
    { value: '440402', label: '香洲区' },
    { value: '440403', label: '斗门区' },
    { value: '440404', label: '金湾区' },
  ],
  '510100': [
    { value: '510104', label: '锦江区' },
    { value: '510105', label: '青羊区' },
    { value: '510106', label: '金牛区' },
    { value: '510107', label: '武侯区' },
    { value: '510108', label: '成华区' },
  ],
  '510300': [
    { value: '510302', label: '自流井区' },
    { value: '510303', label: '贡井区' },
    { value: '510304', label: '大安区' },
    { value: '510311', label: '沿滩区' },
  ],
};
