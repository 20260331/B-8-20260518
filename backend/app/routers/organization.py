"""
Organization API routes.
Defines endpoints for organization CRUD operations.
"""

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.organization import (
    OrganizationCreate,
    OrganizationUpdate,
    OrganizationResponse,
    ApiResponse
)
from app.services.organization import organization_service
from app.utils.logger import logger

router = APIRouter(prefix="/work/organization", tags=["机构管理"])


@router.get(
    "/{organization_id}",
    response_model=ApiResponse,
    summary="获取机构信息",
    description="根据机构ID获取机构详细信息"
)
async def get_organization(
    organization_id: int,
    db: Session = Depends(get_db)
) -> ApiResponse:
    """
    Get organization by ID.
    
    - **organization_id**: 机构ID（必填）
    """
    logger.info(f"API: Get organization request for ID: {organization_id}")
    
    organization = organization_service.get_by_id(db, organization_id)
    
    # Convert to response model
    response_data = OrganizationResponse.model_validate(organization)
    
    return ApiResponse.success(
        data=response_data.model_dump(),
        message="获取机构信息成功"
    )


@router.post(
    "/add",
    response_model=ApiResponse,
    summary="新增机构",
    description="创建新的医疗机构信息"
)
async def create_organization(
    data: OrganizationCreate,
    db: Session = Depends(get_db)
) -> ApiResponse:
    """
    Create new organization.
    
    - **organization_name**: 机构名称（必填）
    - 其他字段可选
    """
    logger.info(f"API: Create organization request: {data.organization_name}")
    
    organization = organization_service.create(db, data)
    response_data = OrganizationResponse.model_validate(organization)
    
    return ApiResponse.success(
        data=response_data.model_dump(),
        message="机构创建成功"
    )


@router.post(
    "/edit",
    response_model=ApiResponse,
    summary="修改机构信息",
    description="更新已存在的机构信息"
)
async def update_organization(
    data: OrganizationUpdate,
    db: Session = Depends(get_db)
) -> ApiResponse:
    """
    Update existing organization.
    
    - **organization_id**: 机构ID（必填）
    - 其他字段可选，只更新提供的字段
    """
    logger.info(f"API: Update organization request for ID: {data.organization_id}")
    
    organization = organization_service.update(db, data)
    response_data = OrganizationResponse.model_validate(organization)
    
    return ApiResponse.success(
        data=response_data.model_dump(),
        message="机构信息更新成功"
    )
