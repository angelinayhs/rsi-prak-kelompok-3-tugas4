from fastapi import Depends, HTTPException
from sqlmodel import Session

from src.database.connection import get_session
from src.dto.Account import AccountCreate
from src.services.Account import AccountService


service = AccountService()


def get_accounts(db: Session = Depends(get_session)):
    return service.get_accounts(db)


def get_account(account_id: int, db: Session = Depends(get_session)):
    return service.get_account(db, account_id)


def create_account(data: AccountCreate, db: Session = Depends(get_session)):
    try:
        return service.create_account(db, data)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


def update_account(account_id: int, data: AccountCreate, db: Session = Depends(get_session)):
    try:
        return service.update_account(db, account_id, data)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


def delete_account(account_id: int, db: Session = Depends(get_session)):
    try:
        return service.delete_account(db, account_id)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
