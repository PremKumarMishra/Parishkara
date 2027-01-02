from sqlalchemy.orm import DeclarativeBase,Mapped,mapped_column,relationship
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy import Enum,VARCHAR,DateTime,func,Text,ForeignKey
import enum
import uuid
import datetime

class UserRole(enum.Enum):
    ADMIN = "admin"
    USER = "user"
    EMPLOYEE = "employee"

class UserStatus(enum.Enum):
    ACTIVE = "active"
    PENDING = "pending"
    SUSPENDED = "suspended"
    DELETED = "deleted"

class ReportType(enum.Enum):
    GARBAGE = "garbage"

class Base(DeclarativeBase):
    def __getitem__(self, key):
        return getattr(self,key)

class User(Base):
    __tablename__ = "users"
    ID : Mapped[UUID] = mapped_column(UUID(as_uuid=True),primary_key=True,default=uuid.uuid4)
    name: Mapped[str] = mapped_column(VARCHAR(150),nullable=False,unique=True)
    role: Mapped[UserRole] = mapped_column(Enum(UserRole,native_enum=False,values_callable = lambda obj:[e.value for e in obj] ),default=UserRole.USER)
    email: Mapped[str] = mapped_column(VARCHAR(255),unique=True,nullable=False,index=True)
    pass_hash: Mapped[str] = mapped_column(VARCHAR(255),nullable=False)
    token_hash: Mapped[str | None] = mapped_column(VARCHAR(255),nullable=True)
    ph : Mapped[str|None] = mapped_column(VARCHAR(20),unique=True,nullable=True)
    status : Mapped[UserStatus] = mapped_column(Enum(UserStatus,native_enum=False,values_callable=lambda obj:[e.value for e in obj]),default=UserStatus.ACTIVE)
    joined_at: Mapped[datetime.datetime] = mapped_column(DateTime(timezone=True),default=func.now())
    updated_at: Mapped[datetime.datetime | None] = mapped_column(DateTime(timezone=True),nullable=True,onupdate=func.now())
    deleted_at: Mapped[datetime.datetime|None] = mapped_column(DateTime(timezone=True),nullable=True)
    reports : Mapped[list["Report"]] = relationship(back_populates="user",cascade="all, delete-orphan",passive_deletes=True)

class Report(Base):
    __tablename__ = "reports"
    ID : Mapped[UUID] = mapped_column(UUID(as_uuid=True),primary_key=True,default=uuid.uuid4)
    desc : Mapped[str] = mapped_column(Text(200),nullable=False)
    report_type: Mapped[ReportType] = mapped_column(Enum(ReportType,native_enum=False,values_callable=lambda obj:[e.value for e in obj ]),default=ReportType.GARBAGE)
    user_id : Mapped[UUID] = mapped_column(UUID(as_uuid=True),ForeignKey("users.ID",ondelete="CASCADE"),nullable=False,index=True)
    user : Mapped["User"] = relationship(back_populates="reports")