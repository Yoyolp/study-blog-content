---
title: Dart
published: 2026-11-28
tags:
  - Flutter
category: language
draft: false
---

:::important
摘抄自：https://www.runoob.com/dart/
:::

这里是一些Dart的笔记

## 什么是 Dart

> Dart 是 Google 开发的一门现代化编程语言，主要用于构建高性能、跨平台的应用程序。
> Dart 支持面向对象、函数式编程等多种编程范式，可以运行在浏览器、服务器、移动端以及桌面平台。
> Dart 是 Flutter 框架的核心语言，通过 Dart 可以快速开发 Android、iOS、Web 和桌面应用。

## Flutter 与 Dart

Flutter 是 Google 推出的跨平台 UI 开发框架，而 Dart 是 Flutter 使用的开发语言。
通过 Flutter + Dart，开发者可以使用一套代码快速构建多个平台的应用。

+    Android 应用
+    iOS 应用
+    Web 应用
+    Windows 应用
+    macOS 应用
+    Linux 应用


## 第一个实例

```dart
void main() {
    print('hello world!');
}
```

`main` 是程序的入口函数声明， Dart 程序永远从 main 开始执行

基本数据类型

| 类型| 说明 | 示例|
|:-|:-|:-|
|String| 文本字符串| ‘str1', "Hello" 注意：字符串内容本身含有单引号时，用双引号包裹更方便，省去转义。Dart 社区约定优先使用单引号 |
|int | ~ |  ~ |
|double| ~ | ~ |
|bool| ~ | ~  |

Dart 支持使用 var 自动推断类型
```dart
void main() {
  var name = 'H';    // 推断为 String
  var age = 25;           // 推断为 int
  var height = 1.68;      // 推断为 double
  var isStudent = true;   // 推断为 bool

  print(name);
  print(age);
}

```

var 推断的类型在编译器就已经确定，之后不能赋值为其他类型

Dart 的书写规范

+ 缩进使用2空格
+ 变量和函数名字使用小驼峰
+ 类名使用大驼峰
+ 常量使用小驼峰
+ 可以使用 `dart format .` 进行自动格式化

## 字符串插值特性

```dart
void main() {
  // 字符串可以用单引号或双引号
  String singleQuoted = 'Hello';
  String doubleQuoted = "World";

  // 多行字符串：使用三个引号
  String multiLine = '''
  这是第一行
  这是第二行
  这是第三行 - yoyo
  ''';

  // 字符串插值：使用 $变量名 或 ${表达式}
  String site = 'yoyo';
  int years = 10;

  // $变量名：直接引用变量
  print('欢迎来到 $site');

  // ${表达式}：嵌入复杂表达式
  print('$site 已经陪伴我们 ${years + 1} 年了');

  // 转义字符
  print('换行符: 第一行\n第二行');
  print('制表符: 列1\t列2');
}
```

常用方法

```dart

void main() {
  String text = '  Hello, yoyo!  ';

  // 去除首尾空格
  print('trim: [${text.trim()}]');

  // 转大写 / 转小写
  print('大写: ${text.toUpperCase()}');
  print('小写: ${text.toLowerCase()}');

  // 是否包含某个子串
  print('包含 yoyo? ${text.contains('yoyo')}');

  // 是否以某字符串开头/结尾
  print('以空格开头? ${text.startsWith(' ')}');
  print('以!结尾? ${text.trim().endsWith('!')}');

  // 字符串替换
  print('替换: ${text.replaceAll('yoyo', 'DART')}');

  // 字符串分割
  String csv = 'Dart,Flutter,Google';
  List<String> items = csv.split(',');
  print('分割结果: $items');

  // 字符串拼接
  print('拼接: ' + 'Hello' + ', ' + 'World');
}
```

## 空值操作


它的核心思想是：默认情况下，所有变量都不能为 null，除非你明确声明。在类型后面加 ? 表示该变量可以为 null。

| 操作符|说明 | 示例|
|:-|:-|:-|
|?? |如果左值为null，使用右赋值|name??'默认名'|
|??=|如果变量为 null，则赋值为右侧|name ??= '默认名'|
|?.|安全访问：对象为 null 时跳过调用|user?.name|
|!|断言非 null（谨慎使用）|name!|


## switch 表达式

```dart
void main() {
  String day = '星期三';

  // switch 表达式：直接返回值
  String mood = switch (day) {
    '星期一' => '有点困',
    '星期二' => '开始适应',
    '星期三' => '干劲十足',
    '星期四' => '期待周末',
    '星期五' => '心情愉悦',
    '星期六' || '星期日' => '自由自在',
    _ => '未知'  // _ 是通配符，相当于 default
  };

  print('yoyo 心情: $mood');
}
```
当然也支持传统 switch case 的形式


## Dart 集合类型

集合是用来存放多个数据的数据结构。

Dart 内置了三种核心集合类型：List（列表）、Set（集合）和 Map（映射），本章将逐一介绍它们的用法。

### 有序列表

```dart
void main() {
  // 使用字面量创建 List
  List<String> sites = ['yoyo', 'Google', 'GitHub'];
  print('网站列表: $sites');

  // 类型推断（省略泛型）
  var numbers = [1, 2, 3, 4, 5];
  print('数字列表: $numbers');

  // 创建空列表
  var emptyList = <String>[];

  // 使用 List.filled 创建固定长度的列表
  var zeros = List.filled(3, 0);  // [0, 0, 0]
  print('填充列表: $zeros');

  // 使用 List.generate 生成列表
  var squares = List.generate(5, (i) => i * i);
  print('平方数列表: $squares');
}
```
支持  map、where、reduce 

### Set 集合

```dart
void main() {
  // 创建 Set（元素自动去重）
  Set<String> tags = {'Dart', 'Flutter', 'Dart', 'yoyo'};
  print('标签集合: $tags');  // {Dart, Flutter, yoyo}，重复的 Dart 被去掉了
  print('标签数量: ${tags.length}');  // 3

  // 添加元素
  tags.add('Google');
  tags.add('Dart');  // Dart 已存在，不会重复添加
  print('添加后: $tags');

  // 删除元素
  tags.remove('Google');
  print('删除后: $tags');

  // 检查是否包含
  print('包含 yoyo? ${tags.contains('yoyo')}');

  // 集合运算
  var setA = {1, 2, 3, 4};
  var setB = {3, 4, 5, 6};

  print('交集: ${setA.intersection(setB)}');  // {3, 4}
  print('并集: ${setA.union(setB)}');          // {1, 2, 3, 4, 5, 6}
  print('差集: ${setA.difference(setB)}');     // {1, 2}
}
```

### Map 键值对映射

```dart
void main() {
  // 使用字面量创建 Map
  Map<String, String> siteInfo = {
    'name': 'yoyo',
    'url': 'https://www.runoob.com',
    'type': '编程教程',
  };

  // 通过键访问值
  print('站点名称: ${siteInfo['name']}');
  print('站点 URL: ${siteInfo['url']}');

  // 访问不存在的键返回 null
  print('描述: ${siteInfo['description']}');  // null

  // 添加/修改键值对
  siteInfo['language'] = '中文';
  siteInfo['name'] = 'yoyo.COM';  // 修改已有键的值
  print('更新后: $siteInfo');

  // 获取所有键和所有值
  print('所有键: ${siteInfo.keys}');
  print('所有值: ${siteInfo.values}');

  // 检查键是否存在
  print('有 url 键? ${siteInfo.containsKey('url')}');
  print('有 desc 键? ${siteInfo.containsKey('desc')}');
}
```
> Map 的键可以是任何类型（String、int 等），但必须保证键的相等性有意义。使用自定义对象作为键时，需要确保正确实现了 == 和 hashCode。


### 展开运算符 ... 与 ...?

展开运算符可以将一个集合的元素"展开"到另一个集合中。


```dart
void main() {
  var basics = ['Dart', 'Flutter'];
  var advanced = ['异步编程', '状态管理'];

  // ... 展开运算符：将另一个集合的元素插入
  var allCourses = ['yoyo 入门', ...basics, ...advanced];
  print('所有课程: $allCourses');

  // ...? 空安全展开：如果集合为 null，则跳过
  List<String>? optionalList;  // 可能为 null
  var safeList = ['第一项', ...?optionalList];
  print('安全展开: $safeList');  // 只有第一项

  optionalList = ['额外内容'];
  safeList = ['第一项', ...?optionalList];
  print('有值展开: $safeList');
}
```
> 所有课程: [yoyo 入门, Dart, Flutter, 异步编程, 状态管理]

> 安全展开: [第一项]

> 有值展开: [第一项, 额外内容]

### 集合中的 if 和 for

```dart
void main() {
  bool showAdmin = true;

  // 集合中的 if：根据条件决定是否包含元素
  var menuItems = [
    '首页',
    '教程',
    if (showAdmin) '管理后台',  // 条件为 true 时才加入
    '关于',
  ];
  print('菜单: $menuItems');

  // 集合中的 for：从另一个集合生成元素
  var numbers = [1, 2, 3];
  var doubled = [
    for (var n in numbers) n * 2,  // 遍历生成新元素
  ];
  print('翻倍: $doubled');

  // if + for 可以组合使用
  var tags = ['Dart', 'Flutter'];
  var links = [
    'yoyo 首页',
    for (var tag in tags) 'https://runoob.com/$tag',
  ];
  print('链接: $links');
}
```

## Dart 函数

### 命名参数与可选参数

Dart 的参数分为两种：必选参数 和可选参数,而可选参数分为命名参数和位置阐述

#### 命名参数

命名参数使用花括号`{}` 包裹，调用时候通过参数名字传递，顺序可以任意.

```dart
// 花括号 {} 中的是命名参数，默认是可选的
// required 关键字标记为必填
String createUser({
  required String name,    // 必填的命名参数
  int age = 0,             // 可选，默认值为 0
  String? email,           // 可选，可以为 null
  bool isVip = false,      // 可选，默认值为 false
}) {
  var info = '用户名: $name, 年龄: $age';
  if (email != null) {
    info += ', 邮箱: $email';
  }
  if (isVip) {
    info += ' [VIP用户]';
  }
  return info;
}

void main() {
  // 命名参数：通过参数名传递，顺序无关
  print(createUser(name: 'runoob', age: 10));
  print(createUser(name: 'admin', email: 'admin@runoob.com', isVip: true));
  // 必填参数不能省略
  // createUser();  // 错误：缺少必填参数 name
}
```

#### 位置参数
位置参数使用`[]` 调用时按照参数传递

```dart
// 方括号 [] 中的是可选位置参数
String buildUrl(String host, [String path = '/', int port = 80]) {
  return 'http://$host:$port$path';
}

void main() {
  // 只传必填参数，可选参数使用默认值
  print(buildUrl('www.runoob.com'));

  // 传 2 个参数
  print(buildUrl('www.runoob.com', '/dart'));

  // 传 3 个参数
  print(buildUrl('localhost', '/api', 8080));
}
```

#### 如何选择?

|场景|推荐方式|原因|
|:-|:-|:-|
|参数很多|命名参数|调用的时候参数名字文档化,不容易传错顺序|
|阐述含义不明显|命名参数|true/false 这类值不说明用途,加名字更加清晰|
|参数很少且含义明确|位置参数|add(1, 2), 简洁明了|
|Flutter Widget 构建|命名参数|Flutter 标准风格|

### 箭头函数和匿名函数

在 Dart 中可以使用 箭头函数作为匿名函数(在表达式只有一条的情况下)

小结

    表达式体：(args) => expression;（不能有分号内的大括号）
    块体：(args) { statements; };


## 类

### 构造函数相关

```dart
class Point {
  // 私有成员：以下划线开头，仅在本文件中可访问
  
  double x;
  double y;

  // 默认构造函数
  Point(this.x, this.y);

  // 命名构造函数：创建原点
  Point.origin()
      : x = 0,
        y = 0;

  // 命名构造函数：从单个值创建（x 和 y 相同）
  Point.diagonal(double value)
      : x = value,
        y = value;

  @override
  String toString() => 'Point($x, $y)';
}

void main() {
  var p1 = Point(3, 4);
  var p2 = Point.origin();
  var p3 = Point.diagonal(5);

  print('yoyo 坐标: $p1, $p2, $p3');
}
```

### 继承和多态

继承是面向对象编程的三大特性之一，它允许一个类基于另一个类进行扩展。

本章介绍 Dart 中的 extends 单继承、方法重写、super 关键字和抽象类

```dart
// 父类（基类、超类）
class Animal {
  String name;

  Animal(this.name);

  void eat() {
    print('$name 在吃东西');
  }

  void sleep() {
    print('$name 在睡觉');
  }
}

// 子类：使用 extends 继承 Animal
class Dog extends Animal {
  String breed;  // 品种

  // 子类构造函数需要调用父类构造函数
  Dog(String name, this.breed) : super(name);

  // 子类新增的方法
  void bark() {
    print('$name（$breed）在汪汪叫！');
  }
}

void main() {
  var dog = Dog('旺财', '金毛');

  // 调用从父类继承的方法
  dog.eat();
  dog.sleep();

  // 调用子类自己的方法
  dog.bark();

  // 子类对象也是父类类型
  Animal animal = dog;  // Dog 是 Animal，可以向上转型
  animal.eat();
}
```


### Mixin 代码复用

Mixin 代码复用

Mixin 是一种在多个类之间复用代码的机制，它解决了"多个类需要共享相同方法但又不适合继承"的问题。

使用 mixin 关键字定义一个 Mixin，使用 with 关键字将其混入到类中。

```dart
// 使用 mixin 关键字定义
mixin Logger {
  // Mixin 中的方法可以被多个类复用
  void log(String message) {
    print('[${DateTime.now()}] $message');
  }

  void logError(String message) {
    print('[ERROR ${DateTime.now()}] $message');
  }
}

mixin TimestampFormatter {
  String formatTimestamp(DateTime dt) {
    return '${dt.year}-${dt.month.toString().padLeft(2, '0')}'
        '-${dt.day.toString().padLeft(2, '0')}';
  }
}

// 使用 with 关键字混入 Mixin
class UserService with Logger, TimestampFormatter {
  void createUser(String name) {
    log('创建用户: $name');
    var now = DateTime.now();
    print('创建时间: ${formatTimestamp(now)}');
  }
}

class OrderService with Logger {
  void createOrder(String orderId) {
    log('创建订单: $orderId');
  }

  void cancelOrder(String orderId) {
    logError('取消订单失败: $orderId');
  }
}

void main() {
  var userService = UserService();
  userService.createUser('runoob');

  var orderService = OrderService();
  orderService.createOrder('ORD-001');
  orderService.cancelOrder('ORD-001');
}

```

Mixin 的限制条件

Mixin 可以使用 on 关键字限制它只能被特定类型的类使用。

```dart
// 基础类
class Animal {
  String name;
  Animal(this.name);
}

// 这个 Mixin 只能混入到 Animal 及其子类中
mixin FlyableMixin on Animal {
  void fly() {
    print('$name 飞起来了！');
  }
}

// Bird 是 Animal，可以用 FlyableMixin
class Bird extends Animal with FlyableMixin {
  Bird(String name) : super(name);
}

// 下面这行会报错：Car 不是 Animal，不能用 FlyableMixin
// class Car with FlyableMixin {}  // 错误！

void main() {
  var bird = Bird('yoyo 小鸟');
  bird.fly();

  // FlyableMixin 中的方法可以访问 Animal 的属性 name
  print('小鸟的名字: ${bird.name}');
}
```

## 泛型

### 类型约束 extends

有时候你希望类型参数只能是某些类型的子类型。

使用 extends 关键字可以对泛型参数施加约束。

```dart
// 定义一个数值计算器
// <T extends num> 约束 T 必须是 num 或其子类（int、double）
class Calculator<T extends num> {
  T a;
  T b;

  Calculator(this.a, this.b);

  // 因为约束了 T extends num，所以可以安全地使用 num 的方法
  double add() => (a + b).toDouble();
  double subtract() => (a - b).toDouble();
  double multiply() => (a * b).toDouble();
  double divide() => a / b;

  void printOperations() {
    print('yoyo 计算器: $a 和 $b');
    print('  加: ${add()}');
    print('  减: ${subtract()}');
    print('  乘: ${multiply()}');
    print('  除: ${divide().toStringAsFixed(2)}');
  }
}

void main() {
  var intCalc = Calculator<int>(10, 3);
  intCalc.printOperations();

  var doubleCalc = Calculator<double>(3.5, 1.5);
  doubleCalc.printOperations();

  // 下面这行会报错：String 不是 num 的子类
  // var strCalc = Calculator<String>('a', 'b');  // 错误！
}
```


## 枚举

### enum 枚举定义

枚举是一种特殊的类，用于表示固定数量的常量值。

最典型的场景是表示状态、方向、颜色等有限选项。

```dart
// 定义枚举
enum Status {
  pending,    // 待处理
  approved,   // 已批准
  rejected,   // 已拒绝
  cancelled,  // 已取消
}

void main() {
  // 使用枚举值
  Status currentStatus = Status.pending;
  print('当前状态: $currentStatus');

  // 通过 .index 获取索引（从 0 开始）
  print('索引值: ${currentStatus.index}');  // 0

  // 通过 .values 获取所有枚举值
  print('所有状态: ${Status.values}');

  // 遍历所有枚举值
  for (var status in Status.values) {
    print('yoyo 状态: $status, 索引: ${status.index}');
  }

  // 通过字符串获取枚举值
  Status parsed = Status.values.byName('approved');
  print('解析出的状态: $parsed');

  // 在 switch 中使用枚举
  switch (currentStatus) {
    case Status.pending:
      print('订单待处理');
      break;
    case Status.approved:
      print('订单已批准');
      break;
    case Status.rejected:
      print('订单被拒绝');
      break;
    case Status.cancelled:
      print('订单已取消');
      break;
  }
}
```

## Symbol 类型

Symbol 代表 Dart 程序中的标识符（变量名、函数名等）。

它在日常开发中不常用，主要在反射（Reflection）和代码生成场景中使用。

```dart
void main() {
  // 使用 # 前缀创建 Symbol
  Symbol sym1 = #runoob;
  Symbol sym2 = #helloWorld;

  print('Symbol 1: $sym1');  // Symbol("runoob")
  print('Symbol 2: $sym2');  // Symbol("helloWorld")

  // Symbol 比较
  Symbol sym3 = #runoob;
  print('sym1 == sym3: ${sym1 == sym3}');  // true

  // Symbol 可以用作 Map 的键
  var metadata = {
    #author: 'yoyo',
    #version: '1.0.0',
    #description: 'Dart 教程',
  };
  print('作者: ${metadata[#author]}');
}
```


## Dart 包管理

### pubspec.yaml 配置

pubspec.yaml 是每个 Dart 项目的核心配置文件，声明了项目的元数据和依赖。

一个典型的 pubspec.yaml 文件结构如下：

```yaml
# 文件路径：pubspec.yaml
name: my_dart_app              # 项目名称（必填，小写+下划线）
description: 一个 Dart 示例项目  # 项目描述
version: 1.0.0                 # 版本号
# publish_to: none             # 如果不想发布到 pub.dev，取消这行注释

environment:
  sdk: '>=3.0.0 <4.0.0'      # Dart SDK 版本范围

dependencies:
  # 项目运行时依赖的第三方包
  http: ^1.1.0                # HTTP 客户端
  path: ^1.8.0                # 路径工具

dev_dependencies:
  # 仅开发时需要的依赖（测试、代码检查等）
  test: ^1.24.0               # 测试框架
  lints: ^2.0.0               # 官方 lint 规则

# 可选：可执行文件入口
# executables:
#   my_app: main
```
版本号的写法说明
| 写法 | 含义 | 示例 |
| :--- | :--- | :--- |
| ^1.1.0 | 兼容1.1.0 到 2.0.0（不含） | 最常用，推荐使用 |
| 1.1.0 | 精确版本 | 不太灵活 |
| >=1.1.0<1.5.0 | 版本范围 | 需要精确控制的时候使用 |
| any | 任意版本 | 不推荐 |

:::note
^ 符号（caret）是 Dart 的默认版本约束方式。^1.1.0 等价于 >=1.1.0 <2.0.0。这意味着可以自动升级次版本和补丁版本，但不能升级主版本（主版本升级可能包含破坏性变更）。

你可以在这个地址寻找各种第三方模块 https://pub.dev
:::

### 外置库和内置库

import 导入语法

import 用于在一个 Dart 文件中引入其他库的代码。

Dart 支持多种导入方式，每种适用于不同的场景。

```dart
// 首先在 pubspec.yaml 的 dependencies 中添加：
//   http: ^1.1.0
// 然后运行：dart pub get

import 'package:http/http.dart' as http;

void main() async {
  // 发送一个 GET 请求
  var url = Uri.parse('https://www.runoob.com');
  var response = await http.get(url);

  print('状态码: ${response.statusCode}');
  print('响应体长度: ${response.body.length} 字符');
}
```


```dart
// dart: 前缀表示 Dart 内置的核心库
import 'dart:math';    // 数学库（随机数、三角函数等）
import 'dart:convert'; // 编码转换库（JSON、Base64 等）
import 'dart:io';      // I/O 库（文件、网络等）

void main() {
  // 使用 dart:math 中的函数
  print('圆周率: $pi');
  print('2 的 10 次方: ${pow(2, 10)}');

  // 使用 dart:convert 中的函数
  var jsonStr = '{"name": "runoob", "age": 10}';
  var decoded = jsonDecode(jsonStr);
  print('解析后的 JSON: $decoded');
  print('用户名: ${decoded['name']}');
}
```

带入本地文件s

```dart
// 相对路径导入：导入同项目中的其他 Dart 文件
import 'src/utils.dart';          // 同目录下的子目录
import '../models/user.dart';    // 上级目录中的文件
import 'constants.dart';         // 同目录下的文件
```

### Typedef 类型别名

typedef 函数类型别名

当一个函数类型被频繁使用时，typedef 可以给它一个清晰的名字。

这对于回调函数、事件处理器等场景特别有用。

```dart
// 定义一个函数类型别名
// 表示：接收两个 int 参数，返回 int 的函数
typedef IntOperation = int Function(int a, int b);

// 定义一个回调类型
// 表示：接收 String 消息，无返回值的函数
typedef MessageCallback = void Function(String message);

// 使用 typedef 作为参数类型
int performOperation(int x, int y, IntOperation operation) {
  return operation(x, y);
}

void logMessage(String msg, MessageCallback callback) {
  print('准备输出消息...');
  callback('[yoyo] $msg');
}

void main() {
  // 传入符合 IntOperation 签名的函数
  int add(int a, int b) => a + b;
  int multiply(int a, int b) => a * b;

  print('10 + 5 = ${performOperation(10, 5, add)}');
  print('10 × 5 = ${performOperation(10, 5, multiply)}');

  // 也可以直接传入匿名函数
  int result = performOperation(20, 4, (a, b) => a ~/ b);
  print('20 ÷ 4 = $result');

  // 使用 MessageCallback
  logMessage('操作完成', (msg) {
    print('收到消息: $msg');
  });
}
```

在 Dart 中函数是一等公民，可以和普通值一样相互传递

```dart
// 直接使用函数类型声明参数（不使用 typedef）
void processNumbers(
  List<int> numbers,
  bool Function(int) filter,
  String Function(int) formatter,
) {
  var filtered = numbers.where(filter);
  for (var n in filtered) {
    print(formatter(n));
  }
}

// 返回一个函数的高阶函数
int Function(int) makeMultiplier(int factor) {
  // 返回的闭包捕获了 factor
  return (int n) => n * factor;
}

void main() {
  var scores = [55, 78, 92, 60, 45, 88];

  print('--- 及格分数 ---');
  processNumbers(
    scores,
    (n) => n >= 60,                    // 过滤条件
    (n) => 'yoyo 分数: $n 分',       // 格式化
  );

  print('--- 高分（> 80）---');
  processNumbers(
    scores,
    (n) => n > 80,
    (n) => '高分: $n 分',
  );

  // 函数作为返回值
  var doubler = makeMultiplier(2);
  var tripler = makeMultiplier(3);
  print('5 × 2 = ${doubler(5)}');
  print('5 × 3 = ${tripler(5)}');
}

```


### 回调模式

回调模式是函数类型最常见的应用场景。

它将"做什么"的控制权交给调用者，让代码更灵活和可复用

```dart
// 定义回调类型
typedef ResultCallback<T> = void Function(T result);
typedef ErrorCallback = void Function(String error);

// 模拟异步操作
void fetchUserData(
  String userId, {
  required ResultCallback<Map<String, dynamic>> onSuccess,
  required ErrorCallback onError,
}) {
  // 模拟网络请求
  print('正在获取用户数据...');

  // 模拟成功/失败
  if (userId == 'runoob') {
    var data = {
      'id': 'runoob',
      'name': 'yoyo 用户',
      'level': 'VIP',
    };
    onSuccess(data);
  } else {
    onError('用户 $userId 不存在');
  }
}

void main() {
  // 使用回调处理结果
  fetchUserData(
    'runoob',
    onSuccess: (data) {
      print('获取成功！');
      print('用户名: ${data['name']}');
      print('等级: ${data['level']}');
    },
    onError: (error) {
      print('获取失败: $error');
    },
  );

  print('---');

  // 测试失败情况
  fetchUserData(
    'unknown',
    onSuccess: (data) {
      print('获取成功');
    },
    onError: (error) {
      print('获取失败: $error');
    },
  );
}
```

:::note
类型别名（typedef）和类型本身在运行时完全等价，它们只是编译期的"昵称"。这意味着你不能用 typedef 来区分两个结构相同但语义不同的类型——它们会被视为同一类型。
:::
