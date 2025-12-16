# Архитектурные правила проекта

## Архитектура: Feature-Sliced Design (FSD)

### Слои и их назначение:
- **app/** - Инициализация, провайдеры, глобальная конфигурация
- **pages/** - Композиция страниц из фич и сущностей
- **features/** - Бизнес-фичи, взаимодействующие с сущностями
- **entities/** - Бизнес-сущности (User, Product, Order)
- **shared/** - Переиспользуемые утилиты, UI-компоненты

### Строгие правила:
- ✅ Разрешены импорты только из вышележащих слоев (app ← pages ← features ← entities ← shared)
- ❌ Запрещены горизонтальные импорты между фичами/сущностями
- ❌ Запрещены импорты из нижележащих слоев (circular dependencies)

### Примеры корректных импортов:
// В features/feature-name/lib/ - можно импортировать из:
import { Button } from '@/shared/ui'
import { userModel } from '@/entities/user'
import { otherFeature } from '@/features/other' // НЕЛЬЗЯ!

// В entities/entity-name/lib/ - можно импортировать из:
import { utils } from '@/shared/lib'
import { api } from '@/shared/api'

### Конкретные сценарии

#### При создании компонента:
1. Проверь слой, в котором находишься
2. Используй только разрешенные импорты
3. Добавь TypeScript типы
4. Если это UI-компонент - помести в shared/ui/

#### При работе с фичами:
- Фича должна быть самодостаточной
- Общая логика выноси в entities/
- UI-компоненты бери из shared/ui/

#### При работе со сторами:
- Используй RTK или Zustand
- Сторы фич размещай в features/*/model/
- Глобальные сторы в app/providers/store



# Code Style

· Используй TypeScript строгого режима
· Названия компонентов - PascalCase (UserProfile)
· Названия функций/переменных - camelCase (getUserName)
· Названия файлов - kebab-case (user-profile.tsx)

# React-специфичные правила

· Используй функциональные компоненты с хуками
· Для side effects - только useEffect, useQuery, экшены сторов
· Для состояний - useState, useReducer, или сторы состояний

# API-взаимодействие

· Используй RTK Query для запросов
· Эндпоинты описывай в shared/api/
· Типы для DTO в shared/api/types/

# UI-компоненты

· Используй shared/ui компоненты
· Кастомные стили - только через CSS modules
· Токены дизайн-системы из shared/ui/theme
