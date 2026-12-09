---
title: TS(gpt)1
published: 2026-12-09
path: /llmnotes/ts-gpt-1/
---

让我用GPT学习模式学习TS.

1. 设计目的、编译机制
2. 基础类型与类型推导
3. any、unknown、never、void
4. interface 与 type
5. 联合类型与交叉类型
6. 类型收窄与类型守卫
7. 函数类型与重载
8. 泛型与泛型约束
9. keyof、typeof、索引访问类型
10. 映射类型、条件类型、infer
11. Utility Types 工具类型
12. 类型声明文件与工程化

## 设计目的

为什么需要TypeScript?

JavaScript 不要求在定义函数时指定参数类型。变量的类型由它所持有的值决定，很多类型相关的错误只有在运行时才会暴露。

在小型项目中，这种灵活性很方便。但在大型项目中，一个函数可能被几十个模块调用，开发者很难保证每个调用者都传入正确的数据。

TypeScript 的解决方案是引入**静态类型检查（Static Type Checking）**。

> 类似python引入的那个什么库的作用，没有参数类型很方便，但是看起来麻烦。

```ts
function add(a: number, b: number): number {
    return a + b;
}

add(1, 2);      // 合法
add(1, "2");    // 类型检查错误
```

这样，在程序真正运行之前，就可以发现一部分潜在错误。

TypeScript 的主要设计目的包括：

- 提前发现类型相关的错误。
- 明确函数、对象和模块之间的接口约束。
- 提供更准确的 IDE 自动补全和代码提示。
- 改善大型项目的可维护性和重构体验。

TS和JS的关系
TS通常被称为JS的超集(SuperSet)
![Pasted image 20261209121941.png](/llmnotes-assets/bde101b24caaed75a59c0d431cc6341786a9e8e6531fa7e188439b74114ed567.png)多了：

- 类型注解
- 接口
- 范型
- 类型推导

之前学习的 JavaScript 知识仍然适用，包括闭包、原型链、事件循环、Promise 等。

TypeScript 并没有重新设计一套运行时对象模型，也没有改变 JavaScript 的基本执行机制。

需要注意，合法的 JavaScript 代码不一定能够通过 TypeScript 的类型检查。

### 如何运行

传统的 TypeScript 开发流程包含两个重要操作：

- **类型检查（Type Checking）**：判断代码是否满足类型约束。
- **代码转换（Transpilation）**：将 TypeScript 转换成 JavaScript。

例如，使用 `tsc`（TypeScript Compiler）：

```bash
tsc main.ts
```

![Pasted image 20261209141606.png](/llmnotes-assets/5b596fa1645b02ad746f49f7568cdfc749dbb1f1267c0fdd17f94de9fbbf187f.png)
这与 C++ 的编译过程有所不同。

| 特性 | C++ | TypeScript |
| --- | --- | --- |
| 源代码 | `.cpp` | `.ts` |
| 类型检查 | 编译期 | 编译期 |
| 常规编译产物 | 机器代码 | JavaScript |
| 执行环境 | CPU / 操作系统 | JavaScript 运行时 |
| 类型对运行时的影响 | 可影响内存布局、重载等 | 类型注解通常被擦除 |

> 有什么不同？

部分运行时和工具也支持直接加载 TypeScript 文件，但其内部仍需要处理 TypeScript 的类型语法。

***

类型擦除(Type Erasure)

这是理解 TypeScript 最重要的概念之一。
下面可以切换查看 TypeScript 源代码及其对应的 JavaScript 产物。

```ts
interface User {
    name: string;
    age: number;
}

function greet(user: User): string {
    return "Hello, " + user.name;
}

const user: User = {
    name: "Alice",
    age: 20
};

console.log(greet(user));
```

示意编译结果，假设目标 JavaScript 版本支持 const。

然后

```js
function greet(user) {
    return "Hello, " + user.name;
}

const user = {
    name: "Alice",
    age: 20
};

console.log(greet(user));
```

可以发现：

`interface User`、`: User`、`: string`、`: number` 都消失了。

这就是类型擦除。

TypeScript 的类型注解主要服务于编译期的类型检查，而不是运行时的数据验证。
当然，并非所有 TypeScript 扩展语法都会被直接擦除，例如某些 `enum` 和 `namespace` 语法会产生运行时代码.

类型错误是否意味着无法运行？

这里需要区分三个概念：

| 概念 | 含义 |
| --- | --- |
| 类型检查错误 | 代码不满足静态类型约束 |
| 代码生成 | 将 TS 转换为 JS |
| 运行时错误 | JavaScript 执行时出现异常 |

这三个过程不是完全绑定的。

例如，`tsc` 默认可以在存在类型检查错误时仍然生成 JavaScript 文件。设置 `noEmitOnError: true` 可以禁止这种情况下的代码输出。

现代前端工具也可能将代码转换与类型检查分开执行，以提高开发效率。

因此，TypeScript 并不是通过强制改变 JavaScript 的运行时行为来实现类型安全的。

例如：

```ts
function double(x: number): number {
    return x * 2;
}

console.log(double("5"));
```

虽然这段代码的类型检查错误，但是运行可以得到10.

## 基础类型

TypeScript 的基础类型很大程度上对应 JavaScript 的数据类型。

| 类型 | 示例 | 含义 |
| --- | --- | --- |
| `number` | `42`、`3.14` | 数值 |
| `string` | `"hello"` | 字符串 |
| `boolean` | `true` | 布尔值 |
| `bigint` | `100n` | 任意精度整数 |
| `symbol` | `Symbol()` | 唯一标识符 |
| `null` | `null` | 空值 |
| `undefined` | `undefined` | 未定义值 |
| `object` | `{ x: 1 }` | 非原始类型 |

与 C++ 不同，TypeScript 没有内置的 `int`、`float` 类型区分，因为它的运行时仍然是 JavaScript。
此外，TypeScript 还引入了 `any`、`unknown`、`never`、`void` 等特殊类型，我们将在下一章专门讲解。

注解非常方便，打冒号就行了。

```ts
/ 变量
let age: number = 20;
let name: string = "Alice";
let active: boolean = true;
/ 函数
function add(a: number, b: number): number {
    return a + b;
}
/ 对象
const user: {
    name: string;
    age: number;
} = {
    name: "Alice",
    age: 20
};
```

这里已经体现了 TypeScript 的一个重要特点：可以直接通过对象的属性结构描述类型，而不需要事先定义类。

数组

```ts
const a: number[] = [1, 2, 3];

const b: Array<number> = [1, 2, 3];
```

后面那种是泛型语法

元组
元组可以约束数组中不同位置的元素类型，并描述其长度,每个位置有特定的类型约束。

```ts
const user: [string, number] = ["Alice", 20];
```

元组在运行时仍然是普通 JavaScript 数组，并不像 Python 的 tuple 那样天然不可变。

例如，React 中经常出现类似这样的返回值类型：

```ts
[number, (value: number) => void]
```

第一个元素是数值，第二个元素是函数。

### 类型推导

TypeScript 并不要求每一个变量都显式声明类型。编译器可以根据上下文自动推断类型。

```ts
let age = 20;
let name = "Alice";
let active = true;
```

TypeScript 会分别推断为 `number`、`string` 和 `boolean`。

函数返回值同样可以推断：

```ts
function add(a: number, b: number) {
    return a + b;
}
```

这与 C++ 中的 `auto` 有一定相似性，但 TypeScript 的类型推导还广泛应用于函数参数的上下文。

```ts
const nums = [1, 2, 3];

const result = nums.map(x => x * 2);
```

这里即使没有指定 `x` 的类型，TypeScript 也知道它是 `number`，因为 `map()` 的类型定义提供了相应的上下文。
这种机制被称为**上下文类型推导（Contextual Typing）**。

***

注意下面的情况

```ts
let a = "hello";
const b = "hello";
```

推导类型会是什么呢？

| 变量 | 推导类型 |
| --- | --- |
| `let a = "hello"` | `string` |
| `const b = "hello"` | `"hello"` |

`"hello"` 本身也可以是一种类型，称为**字面量类型（Literal Type）**。

它比 `string` 更加精确，只允许一个特定的值。
