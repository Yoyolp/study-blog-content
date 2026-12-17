---
title: 经典 House of X 总结
published: 2026-12-17
description: House of Apple
tags:
  - ctfwp
  - heap
category: ctf
draft: false
---
:::note
本来想做一个总结系列的知识汇总，但是比起手搓被AI借过了，感觉这些东西直接让 AI 做成 SKILL， 然后换来更快的做题时间

摘抄自： https://idcm-svg.github.io/HFTTC.github.io/2026/12/08/house-of-basic-heap/
:::

## House Of Force：

House Of Force 是一种针对 *ptmalloc*（glibc 的堆分配器）的经典堆利用（Heap Exploitation）技术。其核心思想是通过修改 Top Chunk 的大小（size 字段），欺骗堆分配器，使其允许申请任意大小的内存，进而将 Top Chunk 推进到任意目标地址，最终实现任意地址读写。

Glibc 在 2.29 版本中针对 House Of Force 加入了严格的校验：
	
```c
// glibc malloc.c 源码校验
if (__glibc_unlikely ((unsigned long) (size) >= (unsigned long) (nb)))
{
    // 检查 top chunk size 是否大于 system_mem (申请的物理内存总量)
    if ((unsigned long) (old_size) < (unsigned long) (nb)
        || (unsigned long) (old_size) >= (unsigned long) (av->system_mem))
        malloc_printerr ("malloc(): memory corruption");
}
```

* 校验机制：检查 Top Chunk 的 `size` 是否小于 av->system_mem。由于正常情况下 system_mem 的值远小于 **0xffffffffffffffff**，被篡改的超大 size 会直接触发错误检测并退出。
* 结论：House Of Force 在 glibc < 2.29** 的环境中是极其稳定高效的技术；但在 **glibc >= 2.29** 的环境中已被彻底修复，无法直接使用。

## House Of Force 的利用技巧

Top Chunk 的分配逻辑如下：

1.  malloc(size) 被调用，分配器计算实际所需的 nb（chunk 大小，补齐头部与对齐）。
2. 如果 Top Chunk Size >= nb，分配器直接从 Top Chunk 的起始位置切出 nb 字节给用户，并将 Top Chunk 的指针指向 Top Chunk + nb，同时更新 Top Chunk 的剩余 size。

若能通过堆溢出覆盖 Top Chunk 的 size 字段为一个极大的值（如 0xffffffffffffffff），分配器就会认为 Top Chunk 拥有无限的可用空间。由于地址计算在 64 位/32 位下会产生无符号数溢出（回绕），可以通过传入一个的负数偏移量或超大分配尺寸，把 Top Chunk 的起始地址移动到系统的任意位置（如 GOT 表、__malloc_hook 或栈上）。 


## House Of Spirit：

house_of_spirit 实际上就是利用堆重叠来制造 UAF

## House Of Einherjar:

House of Einherjar 是一种经典的堆利用技术，核心思想是利用 free 时的向后合并机制。通过伪造 prev_size 并清除 PREV_INUSE 标志位，欺骗 glibc 将当前释放的 chunk 与一个任意位置的伪造 chunk 合并，从而使得下一次 malloc 能够分配到目标地址，实现任意地址写。
#利用条件：

存在堆溢出或者 off-by-null/one，能够修改当前堆的下一个堆的 prev_size

适用情况：不存在 UAF 无法控制空指针
### 利用思路：

1. 堆布局与 **Off-By-Null**： 连续分配几个 Chunk，利用 `edit` 功能在 Chunk 1 中写入过多数据，溢出一个 `\x00` 字节，到紧邻的 Chunk 2 的头部，覆盖掉 PREV_INUSE 标志位。
2. 触发向后合并 ： 同时伪造 Chunk 2 的 `prev_size`。当释放 Chunk 2 时，glibc 会认为前面的很大一块内存包含已被释放的 Chunk 0 和正在使用的 Chunk 1都是空闲的，将它们合并成一个巨大的 Unsortedbin
3. 信息泄露 (Libc Leak)： 因为 Chunk 1 被包含在了这个巨大的 Unsorted Bin 中，当我们重新分配 Chunk 0 时，Chunk 1 的数据区就会被写入 main_arena 的地址（Unsorted Bin 的 fd 和 bk 指针）。打印 Chunk 1 即可泄露 libc 基址。
4. Fastbin 投毒与 Hook 劫持： 释放处于巨大 Chunk 内部的 Fastbin 大小的块，利用重叠的指针修改其 fd，使其指向 __malloc_hook 附近的伪造块。
5. Realloc 栈帧调整与 One Gadget： 将 `__malloc_hook` 劫持为 `realloc+16`，将紧挨着的 `__realloc_hook` 劫持为 `one_gadget`。最后调用 `malloc` 触发执行链，成功 Get Shell。

exp 板子

```python

add(0, 0xf0)
add(1, 0x68)
add(2, 0xf0)
add(3, 0x68)

free(0)
edit(1, p64(0)*12 + p64(0x170) + p8(0))
free(2)
add(0, 0xf0)

show(1)
p.recvuntil(b"Content: ")
main_arena = u64(io.recv(6).ljust(8, b'\x00'))
libc_base = main_arena - 88 - 0x10 - libc.sym['__malloc_hook']
malloc_hook = libc_base + libc.sym['__malloc_hook']
realloc_hook = libc_base + libc.sym["realloc"]
fake_chunk = malloc_hook - 0x23

# gadget = [0x45216, 0x4526a, 0xf02a4, 0xf1147] # remote_gadgets
# one_gadget = libc_base + gadget[1]  # remote

gadget = [0x4525a, 0xef9f4, 0xf0897]  # local_gadgets
one_gadget = libc_base + gadget[2]    # local


log.success('libc_base = {:#x}'.format(libc_base))
log.success('fake_chunk = {:#x}'.format(fake_chunk))

add(4, 0x68)
free(4)
edit(1, p64(fake_chunk))
add(4, 0x68)
add(3, 0xf0)
add(5, 0x68)
edit(5, b"a"*3 + p64(0) + p64(one_gadget) + p64(realloc_hook + 16))

add(6, 0x10)

p.interactive()
```

## House Of Botcake
### house_of_botcake 的利用背景：

在 Glibc 2.28 及以前，Tcache 几乎是在裸奔。当你 free(chunk) 时，系统根本不管这个 chunk 是不是已经在 Tcache 里了。所以只要连续 free(A); free(A);，就能造成 Double Free，让 chunk 的 fd 指向自己，轻松实现 Tcache Poisoning。

glibc 2.29 开始，Tcache 的结构中引入了 key 字段（指向对应 tcache 结构体自身的指针）。当释放 chunk 到 tcache 时，系统会遍历该单向链表检查 key，从而直接缓解了传统的 Tcache Dup（Double Free）。House of Botcake 通过将 chunk 隐藏在 Unsorted Bin 的合并块中，完美绕过了这个 key 的检查，是这个大版本区间内的核心利用手法。
#house_of_botcake 的利用情况：

存在 UAF 等空指针漏洞

edit 次数被限制
#house_of_botcake 利用思路：

假设你有两个相邻的堆块：Chunk A (低地址) 和 Chunk B (高地址，目标块)。你的目标是对 Chunk B 进行 Double Free。

1. 首先连续释放 7 个同等大小的 chunk，讲 chunkB 对应的 tcachebin 链表填满
2. free(chunkB)可以把 chunkB 放置到 UnSortedbin 当中，UnSortedbin 不会存在 tcachebin 的 key 字段
3. free(chunkA)触发合并，使得 chunkA 也进入到 UnSortedbin，与 chunkB 合并成一个大的 UnSorstedbin
4. 腾出 Tcachebin 空间，进行一次 malloc，让满载的 tcache 腾出一个空位
5. 利用 UAF 再次释放 chunkB，此时 B 会进行 Tcachbin 检测：Glibc 检查 B->key 是否等于 tcache。由于 Chunk B 之前是进入 Unsorted Bin 并被合并的，它的 key 根本就没被设置过，所以 B->key != tcache。检查通过， Glibc 以为这是一个新鲜的 chunk，会将它放入 Tcache 中。

最终结果导致堆情况如下：

1. Chunk B 存在于 Tcache 中，我们可以对他随意分配。
2. Chunk B 同时也包裹在那个巨大的 Unsorted Bin chunk 里面。

接下来只需要把那个巨大的 Unsorted Bin chunk 申请出来，就可以直接覆写包含在其中的 Chunk B 的内存。由于 Chunk B 现在在 Tcache 链表里，覆写它的前 8 个字节，就等于篡改了 Tcache 的 fd 指针，从而实现了任意地址分配。
### 为什么要制造堆重叠？

其实我在这里有一点疑惑：既然 Chunk B 掉进 Unsorted Bin 之后就没有 key 了，那我不合并，直接再 free(B) 一次不行吗？为什么非要搭上一个 Chunk A 去触发合并呢？

制造合并堆块的根本目的，不仅仅是为了绕过检查，更是为了达成堆利用创造出 Overlapping Chunks

绕过 key 检查只是手段，而内存重叠才是我们为了劫持控制流真正想要的结果。
#### 1. 假设不合并，会发生什么？

如果只释放 Chunk B 到 Unsorted Bin，然后直接利用 UAF 再次 free(B)，虽然绕过了 Tcache 的 key 检查，B 会进入 Tcache。此时 B 既在 Unsorted Bin，又在 Tcache 中。 这确实是一个 Double Free，但是你很难利用它。 因为当你再次 malloc 把 B 申请出来时，你想要修改它的 fd 指针来实现 Tcache Poisoning。但在你申请它的瞬间，它就从 free 状态变成了 allocated 状态，你需要下一次再去编辑它，这往往受限于程序本身的逻辑，比如有的题目只能写一次，或者不允许直接编辑堆块。(换句话来说，如果题目没有限制 edit 的次数，我们就可以不考虑制造堆重叠)
#### 2. 合并

加入 Chunk A 并触发合并后，情况发生了质变。

当 Chunk A 和 Chunk B 合并成一个巨大的堆块（我们称之为 Chunk A+B）时，Glibc 的视角发生了变化：

*  Glibc 认为：现在 Unsorted Bin 里只有一个巨大的空闲块 Chunk A+B。原本属于 Chunk B 的那片内存，现在变成了这个巨大堆块的 user_data 的一部分。

此时，我们利用漏洞再次 free(B)，把 B 塞进 Tcache。

它既是挂在 Unsorted Bin 里的 Chunk A+B，也是挂在 Tcache 里的 Chunk B，而且物理位置完全被包裹在 Chunk A+B 的内部。
#### 3. 获得合法修改 Tcache fd 指针的权限。

* 申请大块：你发送请求，malloc 一个和 Chunk A+B 尺寸匹配的内存。
* 篡改 chunkB_fd：现在你拥有了这整块巨大内存的合法写入权,由于 Chunk B 被包裹在里面，你可以像往常输入普通字符串一样，直接向这块内存写入数据。我们可以把 chunkB 的 fd 指针修改成 __free_hook、system 的 GOT 表，或者是某个保存返回地址的栈空间。
* 任意地址分配：接下来只需要再 malloc 两次Chunk B 的大小，利用 Tcache Poisoning 第二次 malloc 返回的指针就会直接指向你刚才伪造的目标地址。show 的时候就可以泄露出 heap_base

## House Of Roman：

House of Roman 是一种非常经典且具有挑战性的高级堆利用手法。它的核心是：在没有任何信息泄露的情况下，通过概率爆破，通常是 1/16 的成功率，实现相对地址覆盖，最终获取远程代码执行。

这项技术由安全研究员 Roman 提出，主要针对缺少 puts、printf 等打印输出功能，导致攻击者无法获取 Libc 基址的极端情况。

House of Roman 的本质是组合拳。由于没有地址泄露，我们无法得知 ASLR 也就是地址空间布局随机化加载的 Libc 绝对地址。但是，堆块在特定状态下（如被放入 Unsorted Bin 时），其 fd 和 bk 指针会指向 Libc 内部的 main_arena + 固定偏移。

而 House of Roman 巧妙地利用了这一点：

* ASLR 的弱点：ASLR 虽然随机化了基址，但由于内存页对齐（4KB），地址的最低 12 位（即后 3 个十六进制字符）是固定不变的。
* 局部覆盖（Partial Overwrite）：我们不覆写完整的 8 字节指针，只利用 Use-After-Free (UAF) 覆写指针的最低 2 个字节。这需要猜测半个字节（4 bits），即 16 种可能，所以成功率为 1/16。

见过比较主流的几种方式是在缺少 UAF的情况下利用 fastbin 和 UnSortedbin 构造一个堆重叠，利用堆重叠把 fd 的低地址修改为 0x85dd 例如：edit(1, 0x22, b'a' * 0x10 + p64(0) + p64(0x71) + b'\xdd\x85')

在 `IO_2_1_stdout` 结构体上方偏移约 `0x43` 字节的地方，内存中通常存在类似 `0x000000000000007f` 的数据，这是由地址位错位产生的。这个伪造块的地址通常以 `0x5ed` 或 `0x5dd` 结尾。我们主要爆破的就是倒数第四个字节。在利用 `IO_stdout_2_1` 泄露 libc_base 之后就可以去篡改 `malloc_hook` 为 `one_gadgets。`
