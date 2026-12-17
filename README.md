
```markdown
# UI / API Automation — Saucedemo

Автоматизированные тесты открытого демо-сайта [saucedemo.com](https://www.saucedemo.com)
на **Playwright (Python)**. Проект показывает базовые навыки junior QA:
Page Object, фикстуры, понятные проверки и независимые тесты.

## Что покрыто

**UI-тесты (`tests/ui/`)**
- Успешный логин (`standard_user`)
- Логин с неверным паролем — проверка сообщения об ошибке
- Заблокированный пользователь (`locked_out_user`) — проверка сообщения об ошибке
- Добавление товара в корзину и проверка счётчика
- Удаление товара из корзины
- Сортировка каталога (по цене, по имени)
- Полный сценарий оформления заказа: корзина → данные → обзор → подтверждение

**API-тесты (`tests/api/`)**
> Добавьте при желании: запрос списка товаров, проверка статусов 200/401,
> валидация схемы ответа.

Технически: Page Object (`pages/`), фикстуры в `conftest.py`,
браузер запускается в headless-режиме, каждый тест независим.

## Что сознательно не покрыто и почему

- **Визуальная проверка (скриншоты, пиксельное сравнение).** Требуется отдельная
  инфраструктура и хранение эталонов — вне рамок мини-проекта.
- **Кроссбраузерное тестирование.** Playwright умеет, но увеличит время прогона;
  для демо достаточно одного браузера (Chromium).
- **Нагрузочные тесты.** Нужны специальные инструменты (JMeter, k6) и стенд
  с предсказуемой нагрузкой — это не задача UI-автоматизации.
- **Тесты на медленную загрузку / обрыв сети.** Проверяются вручную
  (DevTools → Network → Slow 3G), в автотесты не выносятся, чтобы не делать
  прогон нестабильным.
- **Тесты на реальном боевом сайте.** Сайт меняется без предупреждения;
  демо-стенд стабилен и создан именно для обучения.

## Как запустить

Требования: Python 3.10+, pip.

```bash
# 1. Клонировать репозиторий
git clone <url>
cd <repo>

# 2. Создать виртуальное окружение и установить зависимости
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt

# 3. Установить браузеры Playwright
playwright install chromium

# 4. Запустить все тесты
npx playwright test

# Запустить только один файл
npx playwright test tests/login.spec.ts

# Запустить только один файл в видимом браузере (для отладки)
npx playwright test tests/login.spec.ts --headed

# Запустить с подробным выводом
npx playwright test tests/login.spec.ts --reporter=list

# Открыть графический интерфейс Playwright (UI Mode)
npx playwright test tests/login.spec.ts --ui
```

## Отчёт

```bash
open -a "Google Chrome" playwright-report/index.html

# открыть report.html в браузере
```

## Структура

```
.
.
├── .github
│   └── workflows
│       └── playwright.yml
├── .gitignore
├── README.md
├── api
│   └── clients
│       └── httpClient.ts
├── data
│   └── users.ts
├── docs
│   ├── bug-reports
│   │   ├── bug-01-login-error-not-clear.md
│   │   ├── bug-02-cart-total-mismatch.md
│   │   └── bug-03-sorting-unstable.md
│   ├── checklist.md
│   ├── test-cases.md
│   └── test-plan.md
├── fixtures
│   ├── auth.fixture.ts
│   ├── baseTest.ts
│   ├── index.ts
│   └── users.ts
├── helpers
│   └── api-client.ts
├── package-lock.json
├── package.json
├── pages
│   ├── CartPage.ts
│   ├── InventoryPage.ts
│   └── LoginPage.ts
├── playwright.config.ts
├── tests
│   ├── api
│   │   └── auth.spec.ts
│   ├── cart.spec.ts
│   ├── checkout.spec.ts
│   ├── login.spec.ts
│   └── sorting.spec.ts
├── tsconfig.json
└── utils
    └── helpers.ts
```

## Тестовые пользователи

| Пользователь | Пароль | Особенности |
|---|---|---|
| `standard_user` | `secret_sauce` | обычный сценарий |
| `locked_out_user` | `secret_sauce` | заблокирован, логин запрещён |
| `problem_user` | `secret_sauce` | ошибки в отображении товаров |
| `error_user` | `secret_sauce` | ошибки при добавлении в корзину |
```

