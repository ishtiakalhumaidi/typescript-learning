function add(a: number, b: number) {
  return a + b;
}
type AddFn = typeof add;
type ReturnValueType<T> = T extends (...args: any[]) => infer RV ? RV : never;

type AddFnReturnValueType = ReturnValueType<AddFn>;

// can be user some utility type by build by typescript
//! https://www.typescriptlang.org/docs/handbook/utility-types.html
