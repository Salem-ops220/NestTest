/*import { UseInterceptors } from "@nestjs/common";
import { CallHandler, ExecutionContext, NestInterceptor } from "@nestjs/common";
import { plainToClass } from "class-transformer";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";

interface ClassConstructor {
new (...args: any[]): {}
}
export function Serialize(dto: ClassConstructor) {
return UseInterceptors(new SerializerInterceptor(dto))
}
export class SerializerInterceptor implements NestInterceptor {
constructor(private dto: ClassConstructor) { }
intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
return next.handle().pipe(
	map((data: any) => {
		const transform = (item: any) => {
			if (item === null || item === undefined) return item;
			const serialized = plainToClass(this.dto, item, { excludeExtraneousValues: true });
			return item.status === true ? serialized : { nom: item.nom };
		};

		return Array.isArray(data) ? data.map(transform) : transform(data);
	}),
);
} }



*/