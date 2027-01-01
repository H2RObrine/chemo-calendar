# 항암 일정표 만들기

항암요법 안내문과 진료후 안내문을 Claude에 올리면, 환자에게 줄 일정표를 만들어 주는 스킬과 도구입니다. 일정표는 두 가지입니다.

| 이름 | 쓰는 곳 |
|---|---|
| **A4 PDF 일정표** | 두 쪽입니다. 종이로 인쇄해서 줍니다. |
| **모바일 웹 일정표** | 링크를 누르면 휴대폰 화면에 맞게 열립니다. PDF가 아닙니다. |

GitHub를 처음 보는 의료진도 따라 할 수 있게 썼습니다. **그냥 쓰기만 할 때는 GitHub 계정이 없어도 됩니다.**

## 바로 시작하기
1. [스킬을 설치합니다](#4-설치하고-쓰기). 한 번만 하면 됩니다.
2. Claude에서 **새 채팅**을 열고 **항암요법 안내문**과 **진료후 안내문**을 올립니다. 먼저 이름과 등록번호를 [가립니다](#3-쓰기-전에-개인정보와-병원-규정).
3. 아래 문장을 복사해 붙여 넣고, **첫 주사일과 몇 번째 사이클인지를 환자에 맞게 바꾼 뒤** 보냅니다. (지어낸 날짜입니다.)
   ```
   chemo-calendar 스킬로 A4 PDF 일정표와 모바일 웹 일정표(링크)를 만들어 줘.
   첫 주사일은 2030년 3월 4일이고 첫 번째 사이클(1차)이야.
   ```
   첫 주사일이 진료후 안내문에 적혀 있으면 빼도 됩니다.
4. Claude가 묻는 말에 답하면 아래와 같은 결과가 나옵니다.

## 이런 것이 나옵니다
**A4 PDF 일정표** (두 쪽)

| 1쪽: 환자용 | 2쪽: 의료진 검토 사항 |
|---|---|
| <img src="examples/page1.png" width="400" alt="환자용 달력과 약 목록"> | <img src="examples/page2.png" width="400" alt="문서끼리 다른 값과 작성 근거"> |

**모바일 웹 일정표** (실제로는 ①부터 ⑤까지 한 화면으로 이어지며, 아래로 내리며 봅니다)

<table><tr valign="top">
<td><b>① 매일 먹는 약과 날짜별 일정</b><br><img src="examples/phone-1-schedule.png" width="250" alt="매일 먹는 약 이름과 날짜마다 병원 시각과 먹는 약"></td>
<td><b>② 병원 방문하는 날</b><br><img src="examples/phone-2-visits.png" width="250" alt="병원에 가는 날짜와 시각"><br><br><b>③ 날짜별 주사</b><br><img src="examples/phone-3-injections.png" width="250" alt="날짜마다 맞는 주사, 놓는 방법과 걸리는 시간"></td>
<td><b>④ 주사 일정과 관계되는 약</b><br><img src="examples/phone-4-related.png" width="250" alt="날짜마다 언제 무슨 약을 먹는지"><br><br><b>⑤ 다음 검사와 진료 장소</b><br><img src="examples/phone-5-next.png" width="250" alt="채혈, X선, 진료 장소"></td>
</tr></table>

모두 지어낸 일정이니 따라 하지 마세요. 직접 열어 보기: [예시 A4 PDF 일정표](examples/example.pdf), [예시 모바일 웹 일정표](https://h2robrine.github.io/chemo-calendar/maker/view.html#2.rZVhT9pAGMe_SvO8PpZeEcb62s9glhhe3OyNkCCQthqMIQHERWUmvoCJmRgWmWOLL6pDxYV9od7T77C0BVpQYtn28tp7fv__3fO_u13YBlUhwEtss5jjoJr6FidgZk13AKuxtVWJotWX4ng5kvBXW1xZ4rgJBAyT6SaooMjK65gcj8kpIKCxHQNUhRJ4x98XdA4qJVDQNa4boK7vQlYDFTSmMyCQZ5uuhGj08KItuod41AMCemHLdD9jtyW-fcXLEdauwTXkTU5i49y26hJ2BrhX9VzohXxmYtuXX6ckRWgiXSZjwW2eC-nd9p1aP6TkNEdOqz2vRGUcHEiiNsCzIYTIKy6bBmyNl0Ls4xusXYvvTWevgh9OXlwOTYj7-kKRmTUY2XwmEMLGjf3QE90D_DRwCwuGh8PWx5CmffvbvnPVilxfZTug0inNDHfAORqKzkj8sAKSEpmk8RKb3wB3OzshX8qrBHZb0Xnxl4DUx802PwI8w4wAbVsVPOo5dSv6BipTEtvYCXXj9MSpXosv58Jq_k03DF4MwfYP3YZcLWErIG2wUNLxcSSaTTzdX4aUJpDZymrcP6_e0Q3SNw5ojKYJMBPUdcBuRexXwcvp85Onc3fHd8Ja1siaoCbl8kyVH8nZExytchzBcalCEuQNoUpgsVXHx76EjY7zuQ5PKuMh1WSUIj9EU6MKWSEJknI1KaEKoQmykEMAH_reuDsH9fPkQ0Fj2Zw7fNGKH5xlq_yQRKpKE9h2N91Pg8a81Mzc-JObbEWVZTdIObbhndufQ3tQkRQc3kn-rYeNHrgu5iCUAoFCkecnx3h5QuJ_2Ej9qw1FCdmIq_EINtIE8rxkgvoEFqfhR-LZNVEPdjYUF20IntukTMDkxrhhk4vgpu60DxYhvJ-TRU2ehM6huK-8xXp3UVW7intV-7YyXUu5_Ac.d277e18c)

## 차례
1. [왜 만들었나](#1-왜-만들었나)
2. [왜 이렇게 나누었나](#2-왜-이렇게-나누었나)
3. [쓰기 전에: 개인정보와 병원 규정](#3-쓰기-전에-개인정보와-병원-규정)
4. [설치하고 쓰기](#4-설치하고-쓰기)
5. [모바일 웹 일정표를 여는 주소: 긴 링크와 짧은 링크](#5-모바일-웹-일정표를-여는-주소-긴-링크와-짧은-링크)
6. [파일 내려받기](#6-파일-내려받기)
7. [내 것으로 복사해 쓰기 (포크)](#7-내-것으로-복사해-쓰기-포크)
8. [아직 안 되는 것](#8-아직-안-되는-것)
9. [자주 막히는 곳](#9-자주-막히는-곳)
10. [파일 설명, 라이선스, 확인한 것](#10-파일-설명-라이선스-확인한-것)

## 1. 왜 만들었나
항암 치료를 받는 환자는 보통 두 가지 종이를 받습니다. 항암요법 안내문에는 "1일, 4일, 8일"처럼 치료 순서로 적혀 있고, 진료후 안내문에는 "3월 8일 오후 2시"처럼 예약 날짜로 적혀 있습니다. 환자는 둘을 맞추어 보며 다음을 스스로 알아내야 합니다.

- 오늘 병원에 가는 날인가, 몇 시까지 어디로 가는가
- 오늘 무슨 약을 언제 몇 알 먹는가

이 도구는 두 문서를 합쳐 **날짜마다 할 일**을 한 장에 보여 줍니다. 의료진이 값을 하나씩 입력하지 않고 문서만 올리면 되게 했습니다. 두 문서의 값이 다르면 도구가 고르지 않고 의료진에게 묻습니다.

## 2. 왜 이렇게 나누었나
일정표는 환자가 던지는 질문의 차례대로 나누었습니다. 스킬이 의료진에게 묻는 차례도 같습니다.

| 묶음 | 환자의 질문 | 이렇게 나눈 이유 |
|---|---|---|
| **병원 방문** | 언제, 어디로 가나요? | 놓치면 치료가 미뤄지므로 달력에서 빨간 글씨로 보입니다. 예약 시각이 없는 날은 "운영시간 이내"로 적고, 시간을 알려 주면 함께 적습니다. 모르면 "시간 확인 요망"으로 적습니다. |
| **날짜별 주사** | 가면 무엇을 맞나요? | 주사는 병원에서만 맞습니다. 환자가 스스로 할 일이 없어 용량은 빼고, 약 이름과 놓는 방법, 걸리는 시간만 적습니다. |
| **주사 일정과 관계되는 약** | 오늘만 먹는 약이 있나요? | 주사 전날, 당일, 다음 날처럼 날마다 달라 가장 헷갈립니다. 약별이 아니라 **날짜별**로 적습니다. 같은 약의 양이 처음과 달라지는 날은 그 양이 **굵은 빨강**으로 나옵니다. |
| **매일 먹는 약** (주사 일정과 관계없는 약) | 날마다 먹는 약은요? | 날짜마다 되풀이해 적으면 달력이 복잡해져, 맨 위에 한 번만 적습니다. |
| **다음 진료와 검사** | 다음에는 언제 오나요? | 오른쪽 위에는 "검사 있음 (진료 1시간 전)"처럼 **언제까지 오면 되는지** 한 줄만 적습니다. 검사 이름과 장소는 맨 아래에 모읍니다. 자세한 준비는 검사하는 부서에서 안내합니다. |

- **약을 두 묶음으로 나눈 까닭**: 처방에는 보통 약 이름, 한 번 먹는 양, 하루 횟수, 며칠분인지가 있습니다. **어느 날 먹는지는 안내문에만** 있습니다. 그래서 날짜에 매인 약과 매일 먹는 약을 나누어, 날짜는 반드시 안내문에서 가져옵니다.
- **찾아서 알리고, 결정은 의료진이 합니다**: 이 스킬은 문서끼리 다른 값, 모자라는 약, 다음 주기와 예약의 차이를 찾아 묻거나 2쪽에 적습니다. 어느 쪽이 맞는지 스스로 정하지 않습니다. 병원에 맞게 자동으로 처리하고 싶은 것이 있으면 [포크해서](#7-내-것으로-복사해-쓰기-포크) 고쳐 쓰세요.
- **약을 세는 말**: 알, 정, 포는 올린 처방전에 적힌 대로, 처방전이 없으면 안내문에 적힌 대로 씁니다. Tab, Cap, pkg는 의료진이 쓰는 말이라 환자용 일정표에는 쓰지 않습니다.
- **약 이름**: 함량, 제약회사 이름, 이름 뒤의 "정"이나 "캡슐"은 빼지만(가스터 정 → 가스터), 츄어블(씹어 먹는 약), 서방(천천히 녹는 약)처럼 먹는 방법을 알려 주는 말은 남깁니다.
- **날짜 세는 법**: 첫 주사일이 1일, 그 전날은 -1일입니다. 0일은 헷갈리기 쉬워 쓰지 않습니다.
- **A4 PDF 일정표에 둘째 쪽을 따로 둔 까닭**: 1쪽은 환자만, 2쪽은 의료진만 봅니다. 문서끼리 다른 값, 뜻이 적히지 않은 기호, 값의 출처(문서와 쪽)를 2쪽에 모읍니다. 모바일 웹 일정표에는 2쪽 내용이 나오지 않습니다.

## 3. 쓰기 전에: 개인정보와 병원 규정
1. **올리기 전에 이름, 등록번호, 생년월일, 의사 이름을 가리세요.** 결과물에 옮기지 않도록 만들었지만, 문서를 올리면 그 내용은 병원 밖의 Claude로 갑니다.
2. **소속 병원의 규정을 먼저 확인하세요.** 환자 문서를 외부 AI에 올려도 되는지, 병원 안내문을 고쳐 써도 되는지는 병원마다 다릅니다. 안내문에 "동의 없이 수정, 변경, 복사할 수 없다"고 적힌 경우도 있습니다.
3. **안내문 원본이나 실제 일정을 GitHub에 올리지 마세요.** 이 저장소와 이것을 포크한 저장소는 누구나 볼 수 있습니다.
4. **환자에게 주기 전에 의료진이 원본과 대조하세요.** AI는 스캔한 글씨를 잘못 읽을 수 있습니다. 2쪽의 "확인이 필요한 사항"을 먼저 보세요.
5. 이 도구는 용량을 계산하거나 권하지 않습니다. 문서에 적힌 일정을 옮겨 적는 진료 보조용입니다. 병원이 만들거나 승인한 것이 아니며, 관련 규제 해당 여부는 확인하지 않았습니다.

## 4. 설치하고 쓰기
### 필요한 것
- Claude 계정. 스킬은 무료 요금제에서도 쓸 수 있습니다([Claude 도움말](https://support.claude.com/en/articles/12512180-use-skills-in-claude)).
- 아래 설정. Claude의 **Settings → Capabilities**에서 확인합니다.

  <img src="examples/settings.png" width="560" alt="Capabilities 설정 화면. Create and edit files와 Use the internet while making files가 켜져 있음">

  1. **Create and edit files**: 켭니다. A4 PDF 일정표와 모바일 웹 일정표를 만드는 데 필요합니다.
  2. **Use the internet while making files**: 켭니다. 스킬이 이 저장소에서 도구를 받아 오는 데 필요합니다.
  3. **Allowed websites**: **Standard download sites only** 그대로 두면 됩니다. 이 상태에서 A4 PDF 일정표와 모바일 웹 일정표가 만들어졌습니다.

  2027년 1월 1일에 본 영어 화면입니다. 요금제나 앱에 따라 이름이 다를 수 있습니다. 예전 화면에서는 1번이 Code execution and file creation, 2번이 Allow network egress였습니다([Claude 도움말](https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude)).
- 병원이나 단체가 계약한 Team, Enterprise 계정은 관리자가 이 설정을 정합니다. 안 보이면 관리자에게 부탁하세요.

### 설치 (한 번만)
1. [chemo-calendar.zip 내려받기](skill/chemo-calendar.zip?raw=true). 압축을 풀지 않습니다. 맥에서 저절로 풀렸다면 `chemo-calendar` 폴더를 다시 압축하세요.
2. Claude 왼쪽 메뉴에서 **Plugins**를 누릅니다.
3. **Add → Upload plugin**을 누르고 받은 ZIP을 올립니다.
4. 메뉴에 Plugins 대신 **Customize**가 보이면 **Customize → Skills → + → Create skill → Upload a skill**입니다.
5. 목록에 `chemo-calendar`가 보이고 스위치가 켜져 있으면 끝입니다.

### 쓰기
1. **새 채팅**을 열고 **항암요법 안내문**과 **진료후 안내문**을 올립니다. PDF나 사진 모두 됩니다. 먹는 약 처방전이 있으면 함께 올립니다.
2. 스킬 이름, 첫 주사일, 몇 번째 사이클인지를 적어 부탁합니다. 아래에서 하나를 복사해 **날짜와 사이클을 환자에 맞게 바꿔** 쓰세요. (지어낸 날짜입니다.)

   **A4 PDF 일정표만 만들 때**
   ```
   chemo-calendar 스킬로 A4 PDF 일정표를 만들어 줘.
   첫 주사일은 2030년 3월 4일이고 첫 번째 사이클(1차)이야.
   ```
   **A4 PDF 일정표와 모바일 웹 일정표를 함께 만들 때**
   ```
   chemo-calendar 스킬로 A4 PDF 일정표와 모바일 웹 일정표(링크)를 만들어 줘.
   첫 주사일은 2030년 3월 4일이고 첫 번째 사이클(1차)이야.
   ```
   - 첫 주사일은 이번 사이클에서 **주사를 처음 맞는 날**입니다. 처방을 받은 날이 아닙니다.
   - "1차"만 쓰면 1차 치료(first-line)로도 읽힐 수 있어 "첫 번째 사이클"이라고 함께 적습니다. 두 번째면 "두 번째 사이클(2차)"입니다.
   - 진료후 안내문에 첫 주사일이 있으면 빼도 됩니다. 적어 두면 안내문의 예약과 맞는지 한 번 더 확인합니다. 둘이 다르면 만들기 전에 묻습니다.
3. Claude가 묶음별로, 정해 둔 문안으로 묻습니다. 보기에서 고르거나 마지막 답인 "직접 입력"으로 적습니다. 문서마다 값이 다르면 다른 값이 모두 보기로 나옵니다. 다음은 해당하면 꼭 묻습니다.
   - 예약 시각이 없는 날에 언제 가면 되는지. "운영시간 이내 아무 때나"를 고르면 시간을 적지 않아도 됩니다
   - 하루 두 번 이상 먹는 약의 먹는 때. "12시간 간격"을 고르면 시각을 정하지 않고 그 말 그대로 적습니다
   - 안내문과 다르게 드시는 약이 있는지
   - 매일 먹는 약을 시작하는 날
   - 이름의 함량만 다른 약이나 하루 횟수만 바뀌는 약이 있으면, 같은 약인지와 어떻게 적을지
   - 다음 진료 때 검사가 있으면, 진료 얼마 전에 오시게 할지
4. A4 PDF 일정표 파일을 받습니다. **2쪽을 읽고 원본과 대조한 뒤** 1쪽을 인쇄해 환자에게 줍니다. 모바일 웹 일정표는 링크로 받아 환자에게 보냅니다. 함께 나오는 HTML 파일은 같은 화면을 인터넷 없이 미리 보는 파일입니다.
5. 고칠 것은 같은 대화에서 말로 부탁합니다. 예: `다음 진료에는 1시간 전에 오시게 바꿔 줘.`

## 5. 모바일 웹 일정표를 여는 주소: 긴 링크와 짧은 링크
긴 링크와 짧은 링크는 모두 **모바일 웹 일정표를 여는 주소**입니다. A4 PDF 일정표를 여는 주소가 아닙니다. PDF는 파일로 받아 인쇄합니다.

환자에게 그림으로 보내면 메신저가 화질을 낮춰 글씨가 흐려질 수 있습니다. 링크로 보내면 글자가 선명하고, 환자는 로그인이나 앱 설치 없이 봅니다.

| | 긴 링크 | 짧은 링크 |
|---|---|---|
| 길이 | 약 1,000자 | 약 70자 |
| 일정은 어디에 있나 | 링크 안에 모두 들어 있음 | 암호로 잠근 파일로 웹에 있음. 여는 열쇠는 링크 안에만 있음 |
| 필요한 것 | 없음. **누구나 바로** | 자기 GitHub 저장소([7번](#7-내-것으로-복사해-쓰기-포크)) |
| 일정이 바뀌면 | 새 링크를 다시 보냄 | **같은 링크**에서 내용만 바뀜 |
| 지우기 | 이미 보낸 링크는 막을 수 없음 | 파일을 지우면 링크가 열리지 않음. 잠근 파일은 저장소 기록에 남음 |

**둘 다 링크를 가진 사람은 누구나 볼 수 있고, 다른 사람에게 전달할 수도 있습니다.** 환자 본인에게만 보내세요. 외부의 주소 줄이기 사이트에는 넣지 마세요. 긴 링크를 넣으면 일정이 그 회사에 남습니다.

### 긴 링크 만들기
일정표를 만든 대화에서 `모바일 웹 일정표를 여는 긴 링크를 만들어 줘`라고 합니다. 나온 링크를 **처음부터 끝까지** 복사해 보냅니다. 일정은 주소의 `#` 뒤에 있고, 브라우저는 이 부분을 웹 서버로 보내지 않습니다. 다만 암호는 아니어서 링크를 전달하는 메신저에는 그대로 남습니다.

### 짧은 링크 만들기
1. 먼저 [7번](#7-내-것으로-복사해-쓰기-포크)을 끝냅니다.
2. 자기 저장소에 올릴 수 있는 Claude Code 대화([claude.ai/code](https://claude.ai/code))에서 일정표를 만들고 `모바일 웹 일정표를 여는 짧은 링크를 만들어 줘`라고 합니다.
3. 올린 뒤 열리기까지 1~2분 걸릴 수 있습니다. 직접 열어 확인한 뒤 보냅니다.

**보낸 뒤 일정이 바뀌면**: `이 짧은 링크의 내용을 고쳐 줘`라고 하고 전에 보낸 링크를 함께 붙여 넣습니다. 열쇠는 그 링크에만 있으니 **링크를 따로 보관해 두세요.** 잃어버리면 새 링크를 만들어야 합니다.

**왜 이 저장소에 바로 짧은 링크를 만들 수 없나요?** 짧은 링크는 저장소에 파일을 올려야 합니다. 그 권한을 공개 스킬에 넣으면 누구나 이 저장소를 바꾸거나 지울 수 있고, 여러 환자의 일정이 한 사람의 계정에 쌓입니다. 그래서 각자 포크해서 쓰도록 했습니다.

## 6. 파일 내려받기
GitHub 계정이 없어도 됩니다.

- **스킬만**: [chemo-calendar.zip](skill/chemo-calendar.zip?raw=true)을 누릅니다. 보통은 이것이면 됩니다.
- **전부**: [저장소 첫 화면](https://github.com/H2RObrine/chemo-calendar)의 파일 목록 위에서 **Code** 단추를 누르고 **Download ZIP**을 누릅니다([GitHub 도움말](https://docs.github.com/en/get-started/start-your-journey/downloading-files-from-github)). 이 ZIP은 스킬로 올리는 파일이 아닙니다. 그 안의 `skill/chemo-calendar.zip`을 올리세요.

## 7. 내 것으로 복사해 쓰기 (포크)
**포크(fork)**는 이 저장소를 통째로 자기 GitHub 계정에 복사하는 것입니다. 복사본은 마음대로 고쳐도 원본에 영향이 없습니다. 짧은 링크를 만들거나 모양을 병원에 맞게 바꾸고 싶을 때 합니다. 긴 링크만 쓴다면 필요 없습니다.

공개 저장소를 포크하면 복사본도 공개되고, 비공개로 바꿀 수 없습니다([GitHub 도움말](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/about-permissions-and-visibility-of-forks)).

### 1단계. 포크하기
1. [github.com](https://github.com)에서 계정을 만들고 로그인합니다. 계정 이름이 링크에 보이니, 드러나도 괜찮은 이름으로 정하세요.
2. [이 저장소](https://github.com/H2RObrine/chemo-calendar) 오른쪽 위의 **Fork**를 누릅니다.
3. 이름은 `chemo-calendar` 그대로 두고 **Create fork**를 누릅니다([GitHub 도움말](https://docs.github.com/en/pull-requests/how-tos/work-with-forks/fork-a-repo)).

### 2단계. 웹 주소 켜기 (GitHub Pages)
1. 자기 저장소의 위쪽 메뉴에서 **Settings**를 누릅니다.
2. 왼쪽 메뉴에서 **Pages**를 누릅니다.
3. **Build and deployment** 아래에서 **Deploy from a branch**를 고릅니다.
4. 가지(branch)는 **main**, 폴더는 **/ (root)**로 두고 **Save**를 누릅니다([GitHub 도움말](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)).
5. 몇 분 뒤 `https://내계정이름.github.io/chemo-calendar/`가 열리면 됩니다.

### 3단계. 스킬의 주소 바꾸기
1. 자기 저장소에서 `skill/chemo-calendar/SKILL.md`를 엽니다.
2. 오른쪽 위의 연필 모양을 누릅니다.
3. "이 스킬이 쓰는 주소" 아래의 **두 줄만** 바꿉니다.
   ```
   - 저장소: `https://github.com/내계정이름/chemo-calendar`
   - 웹 주소: `https://내계정이름.github.io/chemo-calendar/`
   ```
4. **Commit changes...**를 누르고, 이어서 **Commit changes**를 누릅니다([GitHub 도움말](https://docs.github.com/en/repositories/working-with-files/managing-files/editing-files)).
5. 고친 스킬을 Claude에 넣습니다. 저장소를 고쳐도 이미 설치한 스킬은 저절로 바뀌지 않습니다.
   - **쉬운 방법**: 스킬을 이미 설치했다면 Claude에게 `chemo-calendar 스킬의 저장소와 웹 주소를 이 두 줄로 바꿔 줘`라고 하고 두 줄을 붙여 넣은 뒤, 나온 카드에서 저장합니다. 카드가 나오지 않으면 아래 방법을 씁니다.
   - **직접 하는 방법**: 컴퓨터에 `chemo-calendar` 폴더를 만들고 고친 `SKILL.md`를 넣은 뒤, **폴더째** 압축해 [4번](#4-설치하고-쓰기)처럼 올립니다. 함께 있던 `skill/chemo-calendar.zip`에는 아직 원래 주소가 들어 있습니다.

### 4단계. Claude를 내 저장소에 연결하기 (짧은 링크에만 필요)
1. [claude.ai/code](https://claude.ai/code)에 로그인하고 안내에 따라 GitHub를 연결합니다. Pro, Max, Ultra, Team 요금제에서 되고, Enterprise는 Claude Code가 포함된 자리가 필요합니다([Claude Code 문서](https://code.claude.com/docs/en/web-quickstart)).
2. 저장소에 올리기가 거절되면 [Claude GitHub 앱](https://github.com/apps/claude/installations/new)을 자기 계정의 `chemo-calendar`에 설치합니다.
3. 입력칸 아래에서 저장소로 **자기 계정의** `chemo-calendar`를 고릅니다.
4. 안내문을 올리고 일정표를 부탁합니다. 스킬을 찾지 못하면 `skill/chemo-calendar/SKILL.md를 읽고 그대로 해 줘`라고 합니다.
5. Claude가 다른 가지(branch)에 올렸다고 하면 아직 링크가 열리지 않습니다. **Create PR**을 누른 뒤 GitHub에서 합치면(merge) 열립니다.

### 원본이 고쳐졌을 때 따라가기
자기 저장소의 파일 목록 위에서 **Sync fork → Update branch**를 누릅니다([GitHub 도움말](https://docs.github.com/en/pull-requests/how-tos/work-with-forks/syncing-a-fork)). `SKILL.md`를 양쪽에서 고쳤으면 충돌한다고 나올 수 있습니다. 그때는 자기 주소 두 줄을 남기면 됩니다.

### 포크한 뒤 지워도 되는 것과 안 되는 것
- `s/` 안의 이름이 긴 파일은 원본에서 만든 짧은 링크용 잠근 파일입니다. 열쇠 없이는 열 수 없고, 포크에서는 지워도 됩니다. `s/index.html`은 남겨 두세요.
- `maker/`와 `s/index.html`을 옮기거나 지우면 이미 보낸 링크가 열리지 않습니다.

## 8. 아직 안 되는 것
- **집에서 맞는 주사**: 병원 방문 없이 맞는 주사는 표시하지 못합니다.
- **주입 펌프**: 며칠에 걸쳐 들어가는 주사와 펌프를 빼러 가는 날을 따로 표시하지 못합니다.
- **입원해서 받는 요법**: 외래로 다니는 일정만 다룹니다.
- **필요할 때만 먹는 약**: 항구토제, 지사제처럼 날짜가 없는 약은 달력에 넣지 못하고 2쪽에만 적습니다.
- **한 번에 여러 사이클**: 한 사이클(3주나 4주)씩 만듭니다.
- 실제 안내문으로 시험한 요법은 D-VD 첫 번째 사이클 하나입니다. 다른 요법은 지어낸 예시로만 확인했으니 더 꼼꼼히 대조하세요.

## 9. 자주 막히는 곳
| 이런 일이 생기면 | 이렇게 하세요 |
|---|---|
| Claude가 도구를 받지 못한다고 한다 | 4번의 **Use the internet while making files**가 켜져 있는지 봅니다. 켠 뒤에는 새 채팅에서 다시 합니다. |
| 스킬을 쓰지 않고 다른 모양으로 만든다 | 스킬이 켜져 있는지 보고, 새 채팅에서 `chemo-calendar 스킬로`라고 이름을 넣어 다시 부탁합니다. |
| ZIP이 올라가지 않는다 | ZIP을 열었을 때 `chemo-calendar` 폴더가 먼저 보이고 그 안에 `SKILL.md`가 있어야 합니다. |
| "만들지 않았습니다"라고 한다 | 고장이 아닙니다. 값이 빠졌거나 서로 맞지 않아 멈춘 것입니다. 묻는 말에 답하면 이어집니다. |
| "일정을 읽을 수 없습니다"가 보인다 | 링크가 중간에 잘렸거나, 짧은 링크를 올린 지 얼마 되지 않았습니다. 끝까지 복사했는지 보고 몇 분 뒤 다시 엽니다. |
| 모양을 바꾸고 싶다 | 포크한 뒤 Claude에게 `maker/render.css와 render.js를 고쳐 줘`라고 부탁합니다. |

## 10. 파일 설명, 라이선스, 확인한 것
| 파일 | 하는 일 |
|---|---|
| `skill/chemo-calendar/SKILL.md` | Claude가 따라 하는 설명서. 묻는 차례와 규칙이 적혀 있음 |
| `skill/chemo-calendar.zip` | 위 파일을 바로 올릴 수 있게 묶은 것 |
| `maker/` | A4 PDF 일정표와 모바일 웹 일정표를 그리는 도구([설명](maker/README.md), [일정 형식](maker/format.md)) |
| `s/` | 짧은 링크로 여는 모바일 웹 일정표의 잠근 일정 |
| `examples/` | 지어낸 예시 |
| `index.html` | 웹 주소를 그냥 열었을 때 보이는 안내 |

**라이선스**: [MIT](LICENSE). 라이선스 글만 함께 두면 자유롭게 쓰고 고치고 나누어도 됩니다. 보증은 없습니다. 단, `maker/fonts/`의 IBM Plex Sans KR은 MIT가 아니라 [SIL Open Font License 1.1](maker/fonts/LICENSE.txt)을 따릅니다. 병원 안내문의 저작권은 각 병원에 있고 이 라이선스에 들어가지 않습니다.

**확인한 것과 확인하지 않은 것** (2026년 12월 31일)
- Capabilities 설정은 실제 화면에서, 나머지 메뉴 이름은 위에 이어 둔 Claude와 GitHub의 공식 영어 문서에서 확인했습니다. 화면은 바뀔 수 있습니다.
- 다른 계정으로 포크부터 짧은 링크까지 처음부터 끝까지 해 보지는 않았습니다. 막히는 곳이 있으면 저장소의 **Issues**에 적어 주세요. 환자 정보나 실제 일정은 적지 마세요.
