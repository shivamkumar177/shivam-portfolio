---
title: 'Example draft: how to add a post'
description: 'A template that shows up while you work on the site and never in the published version.'
date: 2026-12-23
draft: true
---

This file is a template, not a post. It shows up when you run `npm run dev` and is left out of production builds because of `draft: true` at the top.

## To write your own

1. Copy this file and rename it. The file name becomes the address, so `my-first-post.md` is published at `/writing/my-first-post/`.
2. Change the title, description and date.
3. Write the post in Markdown.
4. Delete the `draft: true` line when it’s ready.

The Writing section appears on the home page as soon as one post is published.

## What you can use

Links like [this one](/), **bold**, *italics*, lists, images, quotes and code:

> A quote looks like this.

```python
def greet(name: str) -> str:
    return f"Hello, {name}"
```
