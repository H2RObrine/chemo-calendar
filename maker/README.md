# 일정 파일 하나로 두 쪽 PDF와 환자 휴대폰 화면 만들기

보통은 스킬이 알아서 쓰므로 직접 다룰 일이 없습니다. 직접 돌리거나 고치려는 분을 위한 설명입니다.

```
pip install playwright        # 크롬이 없으면: playwright install chromium
python3 make.py example-dvd.json 결과
```

- `format.md`: 일정 파일의 형식
- `example-dvd.json`, `example-other.json`: 지어낸 예시
- `make.py`: PDF와 휴대폰 화면, 링크를 만든다. 값이 빠지거나 어긋나면 이유를 말하고 멈춘다. 쓰는 법은 파일 맨 위에 있다
- `render.js`, `render.css`: 그리는 부분. 특정 요법의 내용은 들어 있지 않다
- `view.html`: 링크로 여는 환자 화면. 이미 보낸 링크가 이 파일을 쓰므로 옮기거나 지우지 않는다
- `fonts/`: IBM Plex Sans KR. SIL Open Font License 1.1(`fonts/LICENSE.txt`)

잠그지 않은 실제 일정은 저장소에 올리지 않는다. 용량을 계산하거나 권하지 않는다.
