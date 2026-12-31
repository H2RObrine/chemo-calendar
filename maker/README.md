# 일정 형식 하나로 두 쪽 PDF와 환자 휴대폰 화면 만들기 (시험용)

```
pip install playwright        # 크롬이 없으면: playwright install chromium
python3 make.py example-dvd.json 결과
```

- `format.md`: 일정 형식 설명
- `example-dvd.json`, `example-other.json`: 지어낸 예시
- `render.js`, `render.css`: 그리는 부분. 특정 요법의 내용은 들어 있지 않다
- `view.html`: 링크로 여는 환자 화면. `make.py`에 `--link 이파일의주소`를 붙이면 링크가 나온다. 값은 주소의 `#` 뒤에 담기고 암호가 아니므로 링크를 가진 사람은 누구나 볼 수 있다

이 저장소에는 지어낸 값만 올린다. 용량을 계산하거나 권하지 않는다. 병원에서 만든 문서가 아니다.
