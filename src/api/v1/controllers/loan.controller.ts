import { Request, Response, NextFunction } from "express";
import { loanApplications } from "../models/loan.model";
import { NotFoundError } from "../errors/NotFoundError";
import { ValidationError } from "../errors/ValidationError";

export const getAllLoans = (
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  res.status(200).json({
    message: "Loan applications retrieved",
    count: loanApplications.length,
    data: loanApplications,
  });
};

export const getLoanById = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const loanId = Number(req.params.id);
  const loan = loanApplications.find((item) => item.id === loanId);

  if (!loan) {
    return next(new NotFoundError("Loan application not found", "LOAN_NOT_FOUND"));
  }

  res.status(200).json({
    message: "Loan application retrieved",
    data: loan,
  });
};

export const createLoan = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const { applicant, amount } = req.body;

  if (!applicant || typeof amount !== "number") {
    return next(
      new ValidationError(
        "Applicant and amount are required",
        "VALIDATION_ERROR"
      )
    );
  }

  const newLoan = {
    id: loanApplications.length + 1,
    applicant,
    amount,
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  loanApplications.push(newLoan);

  res.status(201).json({
    message: "Loan application created",
    data: newLoan,
  });
};

export const updateLoan = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const loanId = Number(req.params.id);
  const loan = loanApplications.find((item) => item.id === loanId);

  if (!loan) {
    return next(new NotFoundError("Loan application not found", "LOAN_NOT_FOUND"));
  }

  const { applicant, amount, status } = req.body;

  if (applicant !== undefined) {
    loan.applicant = applicant;
  }

  if (amount !== undefined) {
    loan.amount = amount;
  }

  if (status !== undefined) {
    loan.status = status;
  }

  res.status(200).json({
    message: "Loan application updated",
    data: loan,
  });
};

export const deleteLoan = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const loanId = Number(req.params.id);
  const loanIndex = loanApplications.findIndex((item) => item.id === loanId);

  if (loanIndex === -1) {
    return next(new NotFoundError("Loan application not found", "LOAN_NOT_FOUND"));
  }

  const deletedLoan = loanApplications.splice(loanIndex, 1)[0];

  res.status(200).json({
    message: "Loan application deleted",
    data: deletedLoan,
  });
};