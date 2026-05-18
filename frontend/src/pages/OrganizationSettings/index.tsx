/**
 * Organization Settings Page
 * Main page for viewing, adding, and editing organization information
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { 
  Organization, 
  CATEGORY_OPTIONS, 
  LEVEL_OPTIONS, 
  GRADE_OPTIONS,
  PROVINCE_OPTIONS,
  CITY_OPTIONS,
  DISTRICT_OPTIONS,
  SelectOption
} from '../../types/organization';
import { organizationApi } from '../../services/api';
import { validateField, validationRules } from '../../utils/validators';
import { logger } from '../../utils/logger';
import { ToastType } from '../../App';

interface OrganizationSettingsProps {
  showToast: (type: ToastType, title: string, message: string) => void;
}

// Mode types
type FormMode = 'view' | 'add' | 'edit';

// Default organization ID for viewing/editing
const DEFAULT_ORG_ID = 1;

function OrganizationSettings({ showToast }: OrganizationSettingsProps) {
  // State management
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState<Organization>({});
  const [originalData, setOriginalData] = useState<Organization>({}); // For reset functionality
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [mode, setMode] = useState<FormMode>('view'); // Current mode: view, add, edit
  const [currentOrgId, setCurrentOrgId] = useState<number>(DEFAULT_ORG_ID);
  
  // Location state
  const [cityOptions, setCityOptions] = useState<SelectOption[]>([]);
  const [districtOptions, setDistrictOptions] = useState<SelectOption[]>([]);
  
  // Ref to track if component is mounted
  const isMounted = useRef(true);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      isMounted.current = false;
    };
  }, []);

  // Load organization data on mount
  useEffect(() => {
    loadOrganizationData(DEFAULT_ORG_ID);
  }, []);

  // Update city options when province changes
  useEffect(() => {
    if (formData.provinceCode) {
      setCityOptions(CITY_OPTIONS[formData.provinceCode] || []);
    } else {
      setCityOptions([]);
    }
  }, [formData.provinceCode]);

  // Update district options when city changes
  useEffect(() => {
    if (formData.cityCode) {
      setDistrictOptions(DISTRICT_OPTIONS[formData.cityCode] || []);
    } else {
      setDistrictOptions([]);
    }
  }, [formData.cityCode]);

  // Load organization data from API
  const loadOrganizationData = async (orgId: number) => {
    setLoading(true);
    setErrors({});
    try {
      const data = await organizationApi.getById(orgId);
      if (isMounted.current) {
        setFormData(data);
        setOriginalData(data); // Store original for reset
        setCurrentOrgId(orgId);
        setMode('edit');
        logger.info('Organization data loaded successfully');
      }
    } catch (error) {
      if (isMounted.current) {
        logger.warn('Organization not found, switching to add mode');
        setMode('add');
        setFormData({});
        setOriginalData({});
      }
    } finally {
      if (isMounted.current) {
        setLoading(false);
      }
    }
  };

  // Switch to add new mode
  const handleAddNew = () => {
    setMode('add');
    setFormData({});
    setOriginalData({});
    setErrors({});
    setCurrentOrgId(0);
    showToast('info', '新增模式', '请填写新机构信息');
  };

  // Switch to edit mode (load existing data)
  const handleEditExisting = async () => {
    // If we already have a valid org ID (from a recent create), reload that one
    const idToLoad = currentOrgId > 0 ? currentOrgId : DEFAULT_ORG_ID;
    setLoading(true);
    await loadOrganizationData(idToLoad);
    showToast('info', '编辑模式', `已加载机构信息 (ID: ${idToLoad})`);
  };

  // Handle input change
  const handleInputChange = useCallback((field: keyof Organization, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    
    // Clear error when user types
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  }, [errors]);

  // Handle province change
  const handleProvinceChange = useCallback((provinceCode: string) => {
    const province = PROVINCE_OPTIONS.find(p => p.value === provinceCode);
    setFormData((prev) => ({
      ...prev,
      provinceCode,
      provinceName: province?.label || '',
      cityCode: '',
      cityName: '',
      districtCode: '',
      districtName: '',
      areaName: province?.label || '',
    }));
  }, []);

  // Handle city change
  const handleCityChange = useCallback((cityCode: string) => {
    const city = cityOptions.find(c => c.value === cityCode);
    const currentAreaName = formData.provinceName || '';
    setFormData((prev) => ({
      ...prev,
      cityCode,
      cityName: city?.label || '',
      districtCode: '',
      districtName: '',
      areaName: city ? `${currentAreaName}${city.label}` : currentAreaName,
    }));
  }, [cityOptions, formData.provinceName]);

  // Handle district change
  const handleDistrictChange = useCallback((districtCode: string) => {
    const district = districtOptions.find(d => d.value === districtCode);
    const baseAreaName = `${formData.provinceName || ''}${formData.cityName || ''}`;
    setFormData((prev) => ({
      ...prev,
      districtCode,
      districtName: district?.label || '',
      areaName: district ? `${baseAreaName}${district.label}` : baseAreaName,
    }));
  }, [districtOptions, formData.provinceName, formData.cityName]);

  // Validate form
  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Validate organization name
    const nameResult = validateField(formData.organizationName, validationRules.organizationName);
    if (!nameResult.valid && nameResult.message) {
      newErrors.organizationName = nameResult.message;
    }

    // Validate phone number
    if (formData.telNum) {
      const phoneResult = validateField(formData.telNum, validationRules.telNum);
      if (!phoneResult.valid && phoneResult.message) {
        newErrors.telNum = phoneResult.message;
      }
    }

    // Validate postcode
    if (formData.postcode) {
      const postcodeResult = validateField(formData.postcode, validationRules.postcode);
      if (!postcodeResult.valid && postcodeResult.message) {
        newErrors.postcode = postcodeResult.message;
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async () => {
    if (!validateForm()) {
      showToast('error', '验证失败', '请检查表单中的错误信息');
      return;
    }

    setSaving(true);
    try {
      if (mode === 'add') {
        const created = await organizationApi.create(formData);
        setFormData(created);
        setOriginalData(created);
        setCurrentOrgId(created.organizationId || 0);
        setMode('edit');
        showToast('success', '创建成功', '机构信息已成功创建');
      } else {
        const updated = await organizationApi.update({ ...formData, organizationId: currentOrgId });
        setFormData(updated);
        setOriginalData(updated);
        showToast('success', '保存成功', '机构信息已成功更新');
      }
      logger.info('Organization saved successfully');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : '保存失败';
      showToast('error', '保存失败', errorMessage);
      logger.error('Failed to save organization:', error);
    } finally {
      setSaving(false);
    }
  };

  // Handle form reset - restore to original data
  const handleReset = () => {
    if (mode === 'add') {
      setFormData({});
      setErrors({});
      showToast('info', '重置完成', '表单已清空');
    } else {
      setFormData({ ...originalData });
      setErrors({});
      showToast('info', '重置完成', '表单已恢复到原始数据');
    }
  };

  // Get mode display text
  const getModeText = () => {
    switch (mode) {
      case 'add': return '新增机构';
      case 'edit': return '编辑机构';
      default: return '机构信息';
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p className="loading-text">正在加载机构信息...</p>
      </div>
    );
  }

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div className="page-title">
          <div className="page-title-icon">🏥</div>
          <div>
            <h1>机构信息设置</h1>
            <p>{getModeText()} {mode === 'edit' && currentOrgId ? `(ID: ${currentOrgId})` : ''}</p>
          </div>
        </div>
        <div className="page-actions">
          {/* Mode toggle buttons */}
          <button 
            className={`btn ${mode === 'add' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={handleAddNew}
            disabled={saving}
          >
            <span className="btn-icon">+</span>
            新增
          </button>
          <button 
            className={`btn ${mode === 'edit' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={handleEditExisting}
            disabled={saving}
          >
            <span className="btn-icon">✎</span>
            编辑
          </button>
          <button 
            className="btn btn-secondary" 
            onClick={handleReset}
            disabled={saving}
          >
            <span className="btn-icon">↺</span>
            重置
          </button>
          <button 
            className="btn btn-success" 
            onClick={handleSubmit}
            disabled={saving}
          >
            <span className="btn-icon">{saving ? '⏳' : '✓'}</span>
            {saving ? '保存中...' : '保存'}
          </button>
        </div>
      </div>

      {/* Basic Information Section */}
      <section className="form-section">
        <div className="form-section-header">
          <div className="form-section-icon">📋</div>
          <h2 className="form-section-title">基本信息</h2>
        </div>
        <div className="form-section-content">
          <div className="form-grid form-grid-3">
            {/* Organization Name */}
            <div className="form-field">
              <label className="form-label">
                <span className="form-label-required">*</span>
                机构名称
              </label>
              <input
                type="text"
                className={`form-input ${errors.organizationName ? 'error' : ''}`}
                placeholder="请输入机构名称"
                value={formData.organizationName || ''}
                onChange={(e) => handleInputChange('organizationName', e.target.value)}
              />
              {errors.organizationName && (
                <span className="form-error">⚠ {errors.organizationName}</span>
              )}
            </div>

            {/* Second Name */}
            <div className="form-field">
              <label className="form-label">机构第二名称</label>
              <input
                type="text"
                className="form-input"
                placeholder="请输入机构第二名称"
                value={formData.secondName || ''}
                onChange={(e) => handleInputChange('secondName', e.target.value)}
              />
            </div>

            {/* Organization Code */}
            <div className="form-field">
              <label className="form-label">机构代码</label>
              <input
                type="text"
                className="form-input"
                placeholder="全国统一代码"
                value={formData.organizationCode || ''}
                onChange={(e) => handleInputChange('organizationCode', e.target.value)}
              />
            </div>

            {/* Register Number */}
            <div className="form-field">
              <label className="form-label">登记号</label>
              <input
                type="text"
                className="form-input"
                placeholder="请输入登记号"
                value={formData.registerNumber || ''}
                onChange={(e) => handleInputChange('registerNumber', e.target.value)}
              />
            </div>

            {/* Unit ID */}
            <div className="form-field">
              <label className="form-label">监管平台机构ID</label>
              <input
                type="text"
                className="form-input"
                placeholder="请输入监管平台ID"
                value={formData.unitId || ''}
                onChange={(e) => handleInputChange('unitId', e.target.value)}
              />
            </div>

            {/* Legal Representative */}
            <div className="form-field">
              <label className="form-label">法定代表人</label>
              <input
                type="text"
                className="form-input"
                placeholder="请输入法定代表人姓名"
                value={formData.legalRepresentative || ''}
                onChange={(e) => handleInputChange('legalRepresentative', e.target.value)}
              />
            </div>

            {/* Charge Representative */}
            <div className="form-field">
              <label className="form-label">主要负责人</label>
              <input
                type="text"
                className="form-input"
                placeholder="请输入主要负责人姓名"
                value={formData.chargeRepresentative || ''}
                onChange={(e) => handleInputChange('chargeRepresentative', e.target.value)}
              />
            </div>

            {/* Phone Number */}
            <div className="form-field">
              <label className="form-label">联系电话</label>
              <input
                type="text"
                className={`form-input ${errors.telNum ? 'error' : ''}`}
                placeholder="请输入联系电话"
                value={formData.telNum || ''}
                onChange={(e) => handleInputChange('telNum', e.target.value)}
              />
              {errors.telNum && (
                <span className="form-error">⚠ {errors.telNum}</span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Address Information Section */}
      <section className="form-section">
        <div className="form-section-header">
          <div className="form-section-icon">📍</div>
          <h2 className="form-section-title">地址信息</h2>
        </div>
        <div className="form-section-content">
          <div className="form-grid">
            {/* Location Selectors */}
            <div className="form-field form-field-full">
              <label className="form-label">所在地区</label>
              <div className="address-selector">
                <select
                  className="form-select"
                  value={formData.provinceCode || ''}
                  onChange={(e) => handleProvinceChange(e.target.value)}
                >
                  <option value="">请选择省份</option>
                  {PROVINCE_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <select
                  className="form-select"
                  value={formData.cityCode || ''}
                  onChange={(e) => handleCityChange(e.target.value)}
                  disabled={!formData.provinceCode}
                >
                  <option value="">请选择城市</option>
                  {cityOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <select
                  className="form-select"
                  value={formData.districtCode || ''}
                  onChange={(e) => handleDistrictChange(e.target.value)}
                  disabled={!formData.cityCode}
                >
                  <option value="">请选择区县</option>
                  {districtOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Detailed Address */}
            <div className="form-field">
              <label className="form-label">详细地址</label>
              <input
                type="text"
                className="form-input"
                placeholder="请输入详细地址"
                value={formData.address || ''}
                onChange={(e) => handleInputChange('address', e.target.value)}
              />
            </div>

            {/* Postcode */}
            <div className="form-field">
              <label className="form-label">邮编</label>
              <input
                type="text"
                className={`form-input ${errors.postcode ? 'error' : ''}`}
                placeholder="6位邮编"
                maxLength={6}
                value={formData.postcode || ''}
                onChange={(e) => handleInputChange('postcode', e.target.value)}
              />
              {errors.postcode && (
                <span className="form-error">⚠ {errors.postcode}</span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Qualification Information Section */}
      <section className="form-section">
        <div className="form-section-header">
          <div className="form-section-icon">🏆</div>
          <h2 className="form-section-title">资质信息</h2>
        </div>
        <div className="form-section-content">
          <div className="form-grid form-grid-3">
            {/* Category */}
            <div className="form-field">
              <label className="form-label">机构类别</label>
              <select
                className="form-select"
                value={formData.categoryId || ''}
                onChange={(e) => handleInputChange('categoryId', e.target.value)}
              >
                <option value="">请选择机构类别</option>
                {CATEGORY_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Level */}
            <div className="form-field">
              <label className="form-label">医院级别</label>
              <select
                className="form-select"
                value={formData.levelId || ''}
                onChange={(e) => handleInputChange('levelId', e.target.value)}
              >
                <option value="">请选择医院级别</option>
                {LEVEL_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Grade */}
            <div className="form-field">
              <label className="form-label">医院等次</label>
              <select
                className="form-select"
                value={formData.grade || ''}
                onChange={(e) => handleInputChange('grade', e.target.value)}
              >
                <option value="">请选择医院等次</option>
                {GRADE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Pass Code */}
            <div className="form-field">
              <label className="form-label">批准文号</label>
              <input
                type="text"
                className="form-input"
                placeholder="请输入批准文号"
                value={formData.passCode || ''}
                onChange={(e) => handleInputChange('passCode', e.target.value)}
              />
            </div>

            {/* Pass Date */}
            <div className="form-field">
              <label className="form-label">批准日期</label>
              <input
                type="date"
                className="form-input"
                value={formData.passDate || ''}
                onChange={(e) => handleInputChange('passDate', e.target.value)}
              />
            </div>

            {/* Valid Period */}
            <div className="form-field">
              <label className="form-label">有效期</label>
              <div className="date-range">
                <input
                  type="date"
                  className="form-input"
                  value={formData.beginDate || ''}
                  onChange={(e) => handleInputChange('beginDate', e.target.value)}
                />
                <span className="date-range-separator">至</span>
                <input
                  type="date"
                  className="form-input"
                  value={formData.endDate || ''}
                  onChange={(e) => handleInputChange('endDate', e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Internet Hospital Information Section */}
      <section className="form-section">
        <div className="form-section-header">
          <div className="form-section-icon">🌐</div>
          <h2 className="form-section-title">互联网医院信息</h2>
        </div>
        <div className="form-section-content">
          <div className="form-grid">
            {/* Internet Permit */}
            <div className="form-field">
              <label className="form-label">是否批准为互联网医院</label>
              <div className="radio-group">
                <label className="radio-option">
                  <input
                    type="radio"
                    className="radio-input"
                    name="internetPermit"
                    checked={formData.internetPermit === 1}
                    onChange={() => handleInputChange('internetPermit', 1)}
                  />
                  <span className="radio-label">是</span>
                </label>
                <label className="radio-option">
                  <input
                    type="radio"
                    className="radio-input"
                    name="internetPermit"
                    checked={formData.internetPermit === 0 || formData.internetPermit === undefined}
                    onChange={() => handleInputChange('internetPermit', 0)}
                  />
                  <span className="radio-label">否</span>
                </label>
              </div>
            </div>

            {/* Introduction */}
            <div className="form-field form-field-full">
              <label className="form-label">机构简介</label>
              <textarea
                className="form-textarea"
                placeholder="请输入机构简介信息..."
                rows={5}
                value={formData.introduction || ''}
                onChange={(e) => handleInputChange('introduction', e.target.value)}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default OrganizationSettings;
