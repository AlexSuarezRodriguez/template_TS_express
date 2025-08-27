import { plainToInstance, ClassConstructor } from 'class-transformer';
import { validateOrReject } from 'class-validator';

import { ValidationError, HttpError } from '../errors/types';

export async function validateDTO<T extends object>(
  payload: any,
  DTOClass: ClassConstructor<T>,
): Promise<T> {
  try {
    const dto = plainToInstance(DTOClass, payload);
    await validateOrReject(dto);
    return dto;
  } catch (errors) {
    const formattedErrors = (errors as ValidationError[])
      .map(error => Object.values(error.constraints))
      .flat();
    throw new HttpError(400, JSON.stringify(formattedErrors));
  }
}
