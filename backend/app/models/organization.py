"""
Organization database model.
Represents medical institution information in the database.
"""

from datetime import datetime
from sqlalchemy import Column, Integer, String, Text, DateTime, SmallInteger
from app.database import Base


class Organization(Base):
    """
    Organization ORM model.
    Maps to the 'organization' table in the database.
    """
    
    __tablename__ = "organization"
    
    # Primary key
    organization_id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    
    # Basic information
    organization_name = Column(String(200), nullable=True, comment="互联网医院名称")
    second_name = Column(String(200), nullable=True, comment="机构第二名称")
    organization_code = Column(String(100), nullable=True, comment="机构唯一序号（全国统一代码）")
    register_number = Column(String(100), nullable=True, comment="机构登记号")
    unit_id = Column(String(100), nullable=True, comment="监管平台机构ID")
    
    # Personnel information
    legal_representative = Column(String(50), nullable=True, comment="法定代表人")
    charge_representative = Column(String(50), nullable=True, comment="主要负责人")
    tel_num = Column(String(20), nullable=True, comment="联系电话")
    
    # Location information
    province_code = Column(String(10), nullable=True, comment="地区编码省")
    province_name = Column(String(50), nullable=True, comment="地区名称省")
    city_code = Column(String(10), nullable=True, comment="地区编码市")
    city_name = Column(String(50), nullable=True, comment="地区名称市")
    district_code = Column(String(10), nullable=True, comment="地区编码区")
    district_name = Column(String(50), nullable=True, comment="地区名称区")
    area_name = Column(String(200), nullable=True, comment="医院所在行政区划名称")
    address = Column(String(500), nullable=True, comment="实体医院地址")
    postcode = Column(String(10), nullable=True, comment="邮编")
    
    # Qualification information
    category_id = Column(String(50), nullable=True, comment="机构类别ID（字典）")
    level_id = Column(String(50), nullable=True, comment="医院级别ID（字典）")
    grade = Column(String(50), nullable=True, comment="医院等次")
    pass_code = Column(String(100), nullable=True, comment="批准文号")
    pass_date = Column(String(20), nullable=True, comment="批准日期")
    begin_date = Column(String(20), nullable=True, comment="有效开始日期")
    end_date = Column(String(20), nullable=True, comment="有效截止日期")
    
    # Internet hospital information
    internet_permit = Column(SmallInteger, default=0, comment="是否批准为互联网医院（0否1是）")
    introduction = Column(Text, nullable=True, comment="医疗机构简介")
    
    # Audit information
    status = Column(String(10), default="1", comment="状态 1 待审批 2 审批通过 3审批驳回")
    dept_id = Column(Integer, nullable=True, comment="部门ID")
    create_by = Column(String(50), nullable=True, comment="创建者")
    create_time = Column(DateTime, default=datetime.now, comment="创建时间")
    update_by = Column(String(50), nullable=True, comment="更新者")
    update_time = Column(DateTime, default=datetime.now, onupdate=datetime.now, comment="更新时间")
    
    def __repr__(self):
        return f"<Organization(id={self.organization_id}, name={self.organization_name})>"
