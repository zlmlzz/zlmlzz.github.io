---
title: 短文章专题索引
layout: post
description: 博客短文章专题索引
keywords: 短文章,专题整合,Java,算法,数据库,微服务,运维
---

这个页面按专题索引篇幅较短的文章，适合快速定位到具体内容。

## Java 核心与 Spring 生态

| 文章 | 关联专题 |
| --- | --- |
| [lombok](/2020/03/21/lombok.html) | Java 常用工具和编码规范 |
| [spring事务](/2020/04/02/spring事务.html) | Spring 事务传播、隔离级别和失效场景 |
| [spring mvc](/2021/02/25/springmvc.html) | Spring Web 请求处理流程 |
| [分布式会话与单点登录](/2021/02/25/sso.html) | 登录态、会话共享和认证体系 |
| [AQS](/2021/12/08/AQS.html) | Java 并发源码阅读 |
| [异步调用](/2021/12/08/异步调用.html) | 线程池、异步任务和回调模型 |

## 算法路线

| 文章 | 关联专题 |
| --- | --- |
| [算法](/2021/12/14/算法.html) | 算法分类总入口 |
| [选择排序](/2021/12/16/选择排序.html) | 排序路线中的简单排序 |
| [插入排序](/2021/12/17/插入排序.html) | 排序路线中的简单排序 |
| [优先队列](/2022/05/19/优先队列.html) | 树与堆路线 |
| [比较排序总结](/2022/06/18/比较排序总结.html) | 排序路线横向对比 |

## 数据库与数据工程

| 文章 | 关联专题 |
| --- | --- |
| [数据库架构](/2020/06/11/数据库架构.html) | 数据库架构总览 |
| [索引](/2020/06/11/索引.html) | MySQL 查询优化 |
| [锁](/2020/06/16/锁.html) | MySQL 事务和并发控制 |
| [大数据](/2024/06/01/大数据.html) | 数据库与数据工程入口 |

## 分布式与微服务

| 文章 | 关联专题 |
| --- | --- |
| [分布式全局id](/2021/05/11/分布式全局id.html) | 分布式基础能力 |
| [微服务](/2021/05/31/微服务.html) | 分布式与微服务总入口 |
| [Netty](/2021/12/27/Netty.html) | 网络通信和 RPC 基础 |
| [Dubbo](/2021/12/31/Dubbo.html) | RPC 和服务治理 |
| [Docker](/2022/01/10/Docker.html) | 云原生部署基础 |
| [Eureka](/2022/01/14/Eureka.html) | 注册发现 |
| [Ribbon和Feign](/2022/05/10/Ribbon和Feign.html) | 服务调用 |

## 中间件与运维

| 文章 | 关联专题 |
| --- | --- |
| [RocketMQ](/2021/05/22/RocketMQ.html) | 消息系统对比 |
| [nginx安装新模块](/2022/04/05/nginx安装新模块.html) | Nginx 运维实践 |
| [vimrc配置](/2019/12/30/vimrc.html) | Linux 工具配置 |

{% assign daily_advice_posts = site.posts | where: "category", "生活" | where_exp: "post", "post.tags contains '每日建议' or post.title contains '每日建议'" | sort: "date" | reverse %}
{% assign daily_advice = daily_advice_posts | first %}

## 生活与公开复盘

| 文章 | 关联专题 |
| --- | --- |
| [美好瞬间](/2023/05/04/美好瞬间.html) | 生活记录 |
| [每日建议]({{ daily_advice.url | relative_url }}) | 生活与公开复盘 |
