"""
Pydantic schemas for Organization API.
Defines request and response models with validation.
"""

from datetime import datetime
from typing import Optional, Any
from pydantic import BaseModel, Field, field_validator
import re


class OrganizationBase(BaseModel):
    """Base schema with common organization fields."""
    
    # Basic information
    organization_name: Optional[str] = Field(None, max_length=200, description="互联网医院名称")
    second_name: Optional[str] = Field(None, max_length=200, description="机构第二名称")
    organization_code: Optional[str] = Field(None, max_length=100, description="机构唯一序号（全国统一代码）")
    register_number: Optional[str] = Field(None, max_length=100, description="机构登记号")
    unit_id: Optional[str] = Field(None, max_length=100, description="监管平台机构ID")
    
    # Personnel information
    legal_representative: Optional[str] = Field(None, max_length=50, description="法定代表人")
    charge_representative: Optional[str] = Field(None, max_length=50, description="主要负责人")
    tel_num: Optional[str] = Field(None, max_length=20, description="联系电话")
    
    # Location information
    province_code: Optional[str] = Field(None, max_length=10, description="地区编码省")
    province_name: Optional[str] = Field(None, max_length=50, description="地区名称省")
    city_code: Optional[str] = Field(None, max_length=10, description="地区编码市")
    city_name: Optional[str] = Field(None, max_length=50, description="地区名称市")
    district_code: Optional[str] = Field(None, max_length=10, description="地区编码区")
    district_name: Optional[str] = Field(None, max_length=50, description="地区名称区")
    area_name: Optional[str] = Field(None, max_length=200, description="医院所在行政区划名称")
    address: Optional[str] = Field(None, max_length=500, description="实体医院地址")
    postcode: Optional[str] = Field(None, max_length=10, description="邮编")
    
    # Qualification information
    category_id: Optional[str] = Field(None, max_length=50, description="机构类别ID（字典）")
    level_id: Optional[str] = Field(None, max_length=50, description="医院级别ID（字典）")
    grade: Optional[str] = Field(None, max_length=50, description="医院等次")
    pass_code: Optional[str] = Field(None, max_length=100, description="批准文号")
    pass_date: Optional[str] = Field(None, description="批准日期")
    begin_date: Optional[str] = Field(None, description="有效开始日期")
    end_date: Optional[str] = Field(None, description="有效截止日期")
    
    # Internet hospital information
    internet_permit: Optional[int] = Field(0, ge=0, le=1, description="是否批准为互联网医院（0否1是）")
    introduction: Optional[str] = Field(None, description="医疗机构简介")
    
    # Other fields
    status: Optional[str] = Field(None, max_length=10, description="状态 1 待审批 2 审批通过 3审批驳回")
    dept_id: Optional[int] = Field(None, description="部门ID")
    
    @field_validator('tel_num')
    @classmethod
    def validate_tel_num(cls, v: Optional[str]) -> Optional[str]:
        """Validate phone number format."""
        if v is not None and v.strip():
            # Allow various phone formats: mobile, landline with area code
            pattern = r'^[\d\-\(\)\s]+$'
            if not re.match(pattern, v):
                raise ValueError('电话号码格式不正确')
        return v
    
    @field_validator('postcode')
    @classmethod
    def validate_postcode(cls, v: Optional[str]) -> Optional[str]:
        """Validate postcode format (6 digits for China)."""
        if v is not None and v.strip():
            if not re.match(r'^\d{6}$', v):
                raise ValueError('邮编必须是6位数字')
        return v
    
    class Config:
        from_attributes = True


class OrganizationCreate(OrganizationBase):
    """Schema for creating a new organization."""
    
    organization_name: str = Field(..., min_length=1, max_length=200, description="互联网医院名称")
    
    create_by: Optional[str] = Field(None, max_length=50, description="创建者")
    create_time: Optional[str] = Field(None, description="创建时间")


class OrganizationUpdate(OrganizationBase):
    """Schema for updating an existing organization."""
    
    organization_id: int = Field(..., description="机构ID")
    
    update_by: Optional[str] = Field(None, max_length=50, description="更新者")
    update_time: Optional[str] = Field(None, description="更新时间")


class OrganizationResponse(OrganizationBase):
    """Schema for organization response."""
    
    organization_id: int = Field(..., description="机构ID")
    create_by: Optional[str] = Field(None, description="创建者")
    create_time: Optional[datetime] = Field(None, description="创建时间")
    update_by: Optional[str] = Field(None, description="更新者")
    update_time: Optional[datetime] = Field(None, description="更新时间")
    
    class Config:
        from_attributes = True


class ApiResponse(BaseModel):
    """Standard API response wrapper."""
    
    code: int = Field(200, description="响应状态码")
    message: str = Field("success", description="响应消息")
    data: Optional[Any] = Field(None, description="响应数据")
    
    @classmethod
    def success(cls, data: Any = None, message: str = "操作成功") -> "ApiResponse":
        """Create success response."""
        return cls(code=200, message=message, data=data)
    
    @classmethod
    def error(cls, message: str = "操作失败", code: int = 500) -> "ApiResponse":
        """Create error response."""
        return cls(code=code, message=message, data=None)
