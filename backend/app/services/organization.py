"""
Organization service layer.
Contains business logic for organization CRUD operations.
"""

from datetime import datetime
from typing import Optional
from sqlalchemy.orm import Session

from app.models.organization import Organization
from app.schemas.organization import OrganizationCreate, OrganizationUpdate
from app.utils.logger import logger
from app.utils.exceptions import NotFoundException, DatabaseException


class OrganizationService:
    """Service class for organization operations."""
    
    @staticmethod
    def get_by_id(db: Session, organization_id: int) -> Optional[Organization]:
        """
        Get organization by ID.
        
        Args:
            db: Database session
            organization_id: Organization ID
            
        Returns:
            Organization instance or None
            
        Raises:
            NotFoundException: If organization not found
        """
        logger.info(f"Fetching organization with ID: {organization_id}")
        
        organization = db.query(Organization).filter(
            Organization.organization_id == organization_id
        ).first()
        
        if not organization:
            logger.warning(f"Organization not found: {organization_id}")
            raise NotFoundException(
                message="机构信息未找到",
                detail=f"机构ID {organization_id} 不存在"
            )
        
        logger.info(f"Found organization: {organization.organization_name}")
        return organization
    
    @staticmethod
    def create(db: Session, data: OrganizationCreate) -> Organization:
        """
        Create new organization.
        
        Args:
            db: Database session
            data: Organization creation data
            
        Returns:
            Created organization instance
            
        Raises:
            DatabaseException: If creation fails
        """
        logger.info(f"Creating new organization: {data.organization_name}")
        
        try:
            # Convert Pydantic model to dict, excluding None values
            org_data = data.model_dump(exclude_none=True)
            
            # Set creation metadata
            org_data['create_time'] = datetime.now()
            org_data['update_time'] = datetime.now()
            
            # Convert snake_case to model attributes
            organization = Organization(**org_data)
            
            db.add(organization)
            db.commit()
            db.refresh(organization)
            
            logger.info(f"Organization created successfully with ID: {organization.organization_id}")
            return organization
            
        except Exception as e:
            db.rollback()
            logger.error(f"Failed to create organization: {str(e)}")
            raise DatabaseException(
                message="创建机构失败",
                detail=str(e)
            )
    
    @staticmethod
    def update(db: Session, data: OrganizationUpdate) -> Organization:
        """
        Update existing organization.
        
        Args:
            db: Database session
            data: Organization update data
            
        Returns:
            Updated organization instance
            
        Raises:
            NotFoundException: If organization not found
            DatabaseException: If update fails
        """
        logger.info(f"Updating organization with ID: {data.organization_id}")
        
        # Check if organization exists
        organization = db.query(Organization).filter(
            Organization.organization_id == data.organization_id
        ).first()
        
        if not organization:
            logger.warning(f"Organization not found for update: {data.organization_id}")
            raise NotFoundException(
                message="机构信息未找到",
                detail=f"机构ID {data.organization_id} 不存在"
            )
        
        try:
            # Update fields
            update_data = data.model_dump(exclude_none=True, exclude={'organization_id'})
            update_data['update_time'] = datetime.now()
            
            for field, value in update_data.items():
                if hasattr(organization, field):
                    setattr(organization, field, value)
            
            db.commit()
            db.refresh(organization)
            
            logger.info(f"Organization updated successfully: {organization.organization_name}")
            return organization
            
        except Exception as e:
            db.rollback()
            logger.error(f"Failed to update organization: {str(e)}")
            raise DatabaseException(
                message="更新机构信息失败",
                detail=str(e)
            )


# Create singleton instance
organization_service = OrganizationService()
