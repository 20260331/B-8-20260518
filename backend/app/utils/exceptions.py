"""
Custom exception classes and global exception handlers.
Provides consistent error responses across the API.
"""

from fastapi import Request, status
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError
from sqlalchemy.exc import SQLAlchemyError

from app.utils.logger import logger


class AppException(Exception):
    """Base application exception."""
    
    def __init__(
        self,
        message: str = "应用程序错误",
        code: int = 500,
        detail: str = None
    ):
        self.message = message
        self.code = code
        self.detail = detail
        super().__init__(self.message)


class NotFoundException(AppException):
    """Resource not found exception."""
    
    def __init__(self, message: str = "资源未找到", detail: str = None):
        super().__init__(message=message, code=404, detail=detail)


class BadRequestException(AppException):
    """Bad request exception."""
    
    def __init__(self, message: str = "请求参数错误", detail: str = None):
        super().__init__(message=message, code=400, detail=detail)


class DatabaseException(AppException):
    """Database operation exception."""
    
    def __init__(self, message: str = "数据库操作失败", detail: str = None):
        super().__init__(message=message, code=500, detail=detail)


async def app_exception_handler(request: Request, exc: AppException) -> JSONResponse:
    """Handle application-specific exceptions."""
    logger.error(f"AppException: {exc.message} | Detail: {exc.detail} | Path: {request.url.path}")
    return JSONResponse(
        status_code=exc.code,
        content={
            "code": exc.code,
            "message": exc.message,
            "data": None
        }
    )


async def validation_exception_handler(
    request: Request,
    exc: RequestValidationError
) -> JSONResponse:
    """Handle Pydantic validation errors."""
    errors = exc.errors()
    error_messages = []
    
    for error in errors:
        field = " -> ".join(str(loc) for loc in error["loc"])
        message = error["msg"]
        error_messages.append(f"{field}: {message}")
    
    detail = "; ".join(error_messages)
    logger.warning(f"Validation Error: {detail} | Path: {request.url.path}")
    
    return JSONResponse(
        status_code=status.HTTP_400_BAD_REQUEST,
        content={
            "code": 400,
            "message": "请求参数验证失败",
            "data": {"errors": error_messages}
        }
    )


async def sqlalchemy_exception_handler(
    request: Request,
    exc: SQLAlchemyError
) -> JSONResponse:
    """Handle SQLAlchemy database errors."""
    logger.error(f"Database Error: {str(exc)} | Path: {request.url.path}")
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={
            "code": 500,
            "message": "数据库操作失败，请稍后重试",
            "data": None
        }
    )


async def generic_exception_handler(request: Request, exc: Exception) -> JSONResponse:
    """Handle all unhandled exceptions."""
    logger.error(f"Unhandled Exception: {type(exc).__name__}: {str(exc)} | Path: {request.url.path}")
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={
            "code": 500,
            "message": "服务器内部错误，请稍后重试",
            "data": None
        }
    )
