---
title: Dart01
published: 2026-11-28
tags:
  - Flutter
category: language
draft: true
---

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
  这是第三行 - RUNOOB
  ''';

  // 字符串插值：使用 $变量名 或 ${表达式}
  String site = 'RUNOOB';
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
  String text = '  Hello, RUNOOB!  ';

  // 去除首尾空格
  print('trim: [${text.trim()}]');

  // 转大写 / 转小写
  print('大写: ${text.toUpperCase()}');
  print('小写: ${text.toLowerCase()}');

  // 是否包含某个子串
  print('包含 RUNOOB? ${text.contains('RUNOOB')}');

  // 是否以某字符串开头/结尾
  print('以空格开头? ${text.startsWith(' ')}');
  print('以!结尾? ${text.trim().endsWith('!')}');

  // 字符串替换
  print('替换: ${text.replaceAll('RUNOOB', 'DART')}');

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

  print('RUNOOB 心情: $mood');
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
  List<String> sites = ['RUNOOB', 'Google', 'GitHub'];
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
  Set<String> tags = {'Dart', 'Flutter', 'Dart', 'RUNOOB'};
  print('标签集合: $tags');  // {Dart, Flutter, RUNOOB}，重复的 Dart 被去掉了
  print('标签数量: ${tags.length}');  // 3

  // 添加元素
  tags.add('Google');
  tags.add('Dart');  // Dart 已存在，不会重复添加
  print('添加后: $tags');

  // 删除元素
  tags.remove('Google');
  print('删除后: $tags');

  // 检查是否包含
  print('包含 RUNOOB? ${tags.contains('RUNOOB')}');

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
    'name': 'RUNOOB',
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
  siteInfo['name'] = 'RUNOOB.COM';  // 修改已有键的值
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
  var allCourses = ['RUNOOB 入门', ...basics, ...advanced];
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
> 所有课程: [RUNOOB 入门, Dart, Flutter, 异步编程, 状态管理]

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
    'RUNOOB 首页',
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

  print('RUNOOB 坐标: $p1, $p2, $p3');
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
  var bird = Bird('RUNOOB 小鸟');
  bird.fly();

  // FlyableMixin 中的方法可以访问 Animal 的属性 name
  print('小鸟的名字: ${bird.name}');
}
```





