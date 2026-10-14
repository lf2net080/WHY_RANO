# 🤍오늘의 UI/UX - Frontend 학습 기록🤍
## 학습 날짜:2026-10-14
### 학습 주제:깃허브
#### 학습 키워드:#HTML #CSS #JavaScript

# 📚 GitHub 기초 개념 정리

## 1. 로컬(Local)과 원격(Remote)

| 구분 | 로컬(Local) | 원격(Remote) |

| 저장 위치 | 내 컴퓨터 | GitHub |
| 의미 | 컴퓨터에 있는 저장소 | GitHub에 있는 저장소 |

### 📌 저장소 구조

flowchart TD
    A["📁 저장소"] --> B["💻 로컬(Local)"]
    A --> C["☁️ 원격(Remote)"]
    B --> D["내 컴퓨터에 저장"]
    C --> E["GitHub에 저장"]
```

💡 원격 저장소의 장점
- 집에서도 로그인하면 저장된 파일에 접근할 수 있다.
- 파일을 메일로 따로 보내거나 가지고 다닐 필요가 없다.
- 장소에 관계없이 파일을 편리하게 보관하고 확인할 수 있다.


## 2. Clone(클론)

Clone(클론)은 원격 저장소에 있는 파일을 로컬 저장소로 복제하는 기능이다.

flowchart LR
    A["☁️ 원격 저장소<br/>(GitHub)"]
    -->|"Clone (복제)"|
    B["💻 로컬 저장소<br/>(내 컴퓨터)"]


## 3. GitHub 사용 방법

GitHub를 사용하는 방법에는 **GUI와 CLI** 두 가지가 있다.

| 구분 | GUI | CLI |

| 프로그램 | GitHub Desktop | 터미널(Terminal) |
| 사용 방법 | 버튼을 클릭하여 조작 | 글자(명령어)를 입력하여 조작 |

### 📌 GUI와 CLI 비교

flowchart TD
    A["GitHub 사용 방법"] --> B["GUI"]
    A --> C["CLI"]

    B --> D["GitHub Desktop"]
    C --> E["터미널"]

    D --> F["🖱️ 버튼 클릭"]
    E --> G["⌨️ 명령어 입력"]


## 4. 단축키

`Win + E`: Windows 파일 탐색기 열기


📝 핵심 요약

#Local : 내 컴퓨터에 있는 저장소
#Remote : GitHub에 있는 저장소 
#Clone : 원격 저장소를 로컬 저장소로 복제
#GUI : 버튼을 클릭하는 방식 (GitHub Desktop)
#CLI : 명령어를 입력하는 방식 (터미널)
#Win + E : 파일 탐색기 열기