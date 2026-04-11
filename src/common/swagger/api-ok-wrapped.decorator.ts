import { Type, applyDecorators } from '@nestjs/common';
import { ApiExtraModels, ApiOkResponse, getSchemaPath } from '@nestjs/swagger';

/** Documents `{ success: true, data: T }` from `TransformResponseInterceptor`. */
export function ApiOkWrapped(
  dataModel: Type<unknown>,
  ...extraModels: Type<unknown>[]
) {
  return applyDecorators(
    ApiExtraModels(dataModel, ...extraModels),
    ApiOkResponse({
      schema: {
        type: 'object',
        required: ['success', 'data'],
        properties: {
          success: { type: 'boolean', example: true },
          data: { $ref: getSchemaPath(dataModel) },
        },
      },
    }),
  );
}
