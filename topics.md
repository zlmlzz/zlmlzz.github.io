---
title: 专题总览
layout: post
description: 博客文章专题整合入口
keywords: 专题,Java,算法,数据库,分布式,微服务,中间件,AI Coding,Codex,OpenSpec,运维,生活
---

这个页面按学习和查阅路径重新组织已有文章，方便按主题连续阅读。

## 后端技术体系总览

建议按下面顺序阅读：

1. Java 核心与 Spring 生态：先掌握语言基础、并发、JVM、Spring、MyBatis 和常用工程实践。
2. 数据结构与算法路线：先看 [算法路线图](/algorithm-roadmap.html)，再按线性结构、排序、树、哈希和高级结构补齐。
3. 数据库与数据工程：围绕 MySQL、Redis、索引、锁、读写分离、分库分表和大数据入口建立数据层能力。
4. 分布式与微服务架构：把微服务、注册发现、RPC、容器、限流、分布式事务和全局 ID 放在同一条架构线中理解。
5. 中间件与消息系统：将 MQ、Kafka、RabbitMQ、RocketMQ、ES、ELK、Zookeeper、Nginx 等作为工程组件体系整理。
6. AI Coding 与工程协作：把 Codex、OpenSpec、配置边界和协作工作流连成可复用的工程实践。
7. 运维、云原生与可观测性：把 Linux、网络、脚本、Docker、K8S、负载均衡和监控工具连成部署运维路线。

## Java 核心与 Spring 生态

定位：语言基础、并发、JVM、框架和工程实践。

{% assign java_posts = site.posts | where: "category", "Java技术" | sort: "date" %}
{% for post in java_posts %}
- [{{ post.title }}]({{ post.url | relative_url }})
{% endfor %}

## 数据结构与算法路线

定位：面试基础、数据结构和常见算法实现。

[算法路线图](/algorithm-roadmap.html) 是算法分类的主入口，下面是简版结构。

| 子路线 | 推荐文章 |
| --- | --- |
| 基础入口 | [算法](/2021/12/14/算法.html) |
| 线性结构 | [数组](/2021/12/21/数组.html)、[栈](/2021/12/23/栈.html)、[队列](/2021/12/24/队列.html)、[链表](/2021/12/27/链表.html) |
| 排序 | [选择排序](/2021/12/16/选择排序.html)、[插入排序](/2021/12/17/插入排序.html)、[归并排序](/2022/01/12/归并排序.html)、[快速排序](/2022/01/17/快速排序.html)、[冒泡排序](/2022/06/06/冒泡排序.html)、[希尔排序](/2022/06/07/希尔排序.html)、[计数排序](/2022/08/08/计数排序.html)、[比较排序总结](/2022/06/18/比较排序总结.html) |
| 查找与映射 | [二分查找](/2022/01/19/二分查找.html)、[集合和映射](/2022/02/16/集合和映射.html)、[哈希表](/2022/08/07/哈希表.html) |
| 树与堆 | [二分搜索树](/2022/01/22/二分搜索树.html)、[最大堆](/2022/05/01/最大堆.html)、[优先队列](/2022/05/19/优先队列.html)、[平衡树和AVL树](/2022/07/24/平衡树和AVL树.html)、[红黑树](/2022/07/30/红黑树.html) |
| 高级结构 | [线段树](/2022/07/11/线段树.html)、[字典树](/2022/07/19/字典树.html)、[并查集](/2022/07/23/并查集.html) |

## 数据库与数据工程

定位：数据建模、查询性能、并发控制、缓存和分布式数据架构。

{% assign database_posts = site.posts | where: "category", "数据库" | sort: "date" %}
{% for post in database_posts %}
- [{{ post.title }}]({{ post.url | relative_url }})
{% endfor %}
- [FastDFS](/2021/03/14/FastDFS.html)：文件存储组件。

## 分布式与微服务架构

定位：服务拆分、服务治理、容器化、分布式一致性和流量保护。

{% assign architecture_posts = site.posts | where: "category", "分布式与微服务" | sort: "date" %}
{% for post in architecture_posts %}
- [{{ post.title }}]({{ post.url | relative_url }})
{% endfor %}

## 中间件与消息系统

定位：消息、搜索、日志、协调、负载均衡和常用基础设施。

{% assign middleware_posts = site.posts | where: "category", "中间件" | sort: "date" %}
{% for post in middleware_posts %}
- [{{ post.title }}]({{ post.url | relative_url }})
{% endfor %}

## AI Coding 与工程协作

定位：AI coding 工具、规格驱动开发、配置边界、安全审批和可复用协作流程。

- [OpenSpec 使用文档](/2026/06/04/OpenSpec使用文档.html)
- [Codex 配置与安全边界实践](/2026/06/26/Codex配置与安全边界实践.html)

## 运维、云原生与可观测性

定位：Linux、网络、脚本、容器、编排、负载均衡、监控和链路追踪。

{% assign ops_posts = site.posts | where: "category", "运维工具" | sort: "date" %}
{% for post in ops_posts %}
- [{{ post.title }}]({{ post.url | relative_url }})
{% endfor %}
- [Docker](/2022/01/10/Docker.html)
- [K8S](/2022/01/11/K8S.html)
- [nginx](/2020/03/28/nginx.html)
- [nginx安装新模块](/2022/04/05/nginx安装新模块.html)
- [keepalived](/2021/01/05/keepalived.html)
- [LVS](/2021/01/12/lvs.html)

## 生活与公开复盘

定位：公开可读的生活记录、个人复盘和每日建议。

{% assign life_posts = site.posts | where: "category", "生活" | sort: "date" %}
{% for post in life_posts %}
- [{{ post.title }}]({{ post.url | relative_url }})
{% endfor %}

## 短文章专题索引

[短文章专题索引](/short-posts.html) 按专题整理篇幅较短的文章，适合快速查找入口。
