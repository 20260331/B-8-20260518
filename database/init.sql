-- PostgreSQL Database Initialization Script
-- Creates organization table and inserts default test data

-- Create organization table
CREATE TABLE IF NOT EXISTS organization (
    organization_id SERIAL PRIMARY KEY,
    
    -- Basic information
    organization_name VARCHAR(200),
    second_name VARCHAR(200),
    organization_code VARCHAR(100),
    register_number VARCHAR(100),
    unit_id VARCHAR(100),
    
    -- Personnel information
    legal_representative VARCHAR(50),
    charge_representative VARCHAR(50),
    tel_num VARCHAR(20),
    
    -- Location information
    province_code VARCHAR(10),
    province_name VARCHAR(50),
    city_code VARCHAR(10),
    city_name VARCHAR(50),
    district_code VARCHAR(10),
    district_name VARCHAR(50),
    area_name VARCHAR(200),
    address VARCHAR(500),
    postcode VARCHAR(10),
    
    -- Qualification information
    category_id VARCHAR(50),
    level_id VARCHAR(50),
    grade VARCHAR(50),
    pass_code VARCHAR(100),
    pass_date VARCHAR(20),
    begin_date VARCHAR(20),
    end_date VARCHAR(20),
    
    -- Internet hospital information
    internet_permit SMALLINT DEFAULT 0,
    introduction TEXT,
    
    -- Audit information
    status VARCHAR(10) DEFAULT '1',
    dept_id INTEGER,
    create_by VARCHAR(50),
    create_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    update_by VARCHAR(50),
    update_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_organization_name ON organization(organization_name);
CREATE INDEX IF NOT EXISTS idx_organization_code ON organization(organization_code);

-- Insert default test data (ID = 1)
INSERT INTO organization (
    organization_id,
    organization_name,
    second_name,
    organization_code,
    register_number,
    unit_id,
    legal_representative,
    charge_representative,
    tel_num,
    province_code,
    province_name,
    city_code,
    city_name,
    district_code,
    district_name,
    area_name,
    address,
    postcode,
    category_id,
    level_id,
    grade,
    pass_code,
    pass_date,
    begin_date,
    end_date,
    internet_permit,
    introduction,
    status,
    create_by,
    create_time  
) VALUES (
    1,
    '示例互联网医院',
    '示例医院第二名称',
    'DEMO-2024-001',
    'REG-2024-001',
    'UNIT-001',
    '张三',
    '李四',
    '010-12345678',
    '110000',
    '北京市',
    '110100',
    '北京市',
    '110101',
    '东城区',
    '北京市东城区',
    '北京市东城区长安街1号',
    '100000',
    'CAT001',
    'LEVEL001',
    '三级甲等',
    'PASS-2024-001',
    '2024-01-01',
    '2024-01-01',
    '2029-12-31',
    1,
    '本院是一所集医疗、教学、科研、预防、保健、康复为一体的现代化三级甲等综合医院。医院秉承"以患者为中心"的服务理念，致力于为广大患者提供优质、高效、便捷的医疗服务。',
    '2',
    'system',
    CURRENT_TIMESTAMP
) ON CONFLICT (organization_id) DO NOTHING;

-- Reset sequence to avoid ID conflicts
SELECT setval('organization_organization_id_seq', (SELECT MAX(organization_id) FROM organization));
