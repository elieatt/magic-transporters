import { ClassConstructor, plainToClass } from 'class-transformer';

export function serializeData(dto: ClassConstructor<unknown>, data: any) {
	return plainToClass(dto, data, { excludeExtraneousValues: true });
}
