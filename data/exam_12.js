window.PROBLEM_SETS = window.PROBLEM_SETS || [];

(function () {
  const SETUP_T3_01 = `import os, pandas as pd
os.makedirs("data", exist_ok=True)
pd.DataFrame({
    'A': [120, 135, 122, 124, 135, 122, 145, 160, 155, 142, 144, 135, 167],
    'B': [110, 132, 123, 119, 123, 115, 140, 162, 142, 138, 135, 142, 160]
}).to_csv("data/exam12_t3_01.csv", index=False)
`;

  const SETUP_T3_02 = `import os, numpy as np, pandas as pd
os.makedirs("data", exist_ok=True)
np.random.seed(42)
_n = 100
_age = np.random.randint(20, 80, _n)
_bmi = np.random.uniform(18, 35, _n)
_blood_sugar = np.random.uniform(80, 200, _n)
_z = -25 + 0.12 * _age + 0.55 * _bmi + 0.04 * _blood_sugar
_prob = 1 / (1 + np.exp(-_z))
_diabetes = np.random.binomial(1, _prob)
pd.DataFrame({
    'age': _age,
    'bmi': _bmi,
    'blood_sugar': _blood_sugar,
    'diabetes': _diabetes
}).to_csv("data/exam12_t3_02.csv", index=False)
`;

  const exam12Problems = [
    {
      id: "exam-12-t1-01",
      category: "12회 기출",
      type: "1유형",
      num: "1유형 1번",
      fileLabel: "data/exam12_t1_01.csv",
      title: "[12회 기출 1유형-1] 조건부 도서 권수 필터링",
      desc: "도서 정보 데이터셋이다. 도서명(title) 컬럼에 'python'이라는 단어가 포함되어 있고(대소문자 구분 없음), 발행일(published_time)이 2020년 4월 1일 이후(> '2020-04-01')인 도서의 총 권수를 구하시오.",
      dataInfo: "- data/exam12_t1_01.csv (10행 4열)<br>- 컬럼: book_id, title(결측 포함), published_time, price",
      setupPy: `import os, pandas as pd
os.makedirs("data", exist_ok=True)
pd.DataFrame({
    'book_id': [101, 102, 103, 104, 105, 106, 107, 108, 109, 110],
    'title': [
        'Learning Python for Data Science',
        'Advanced JAVA Programming',
        'PYTHON 머신러닝 완벽 가이드',
        'Data Analysis with R',
        'Do it! 점프 투 파이썬',
        'python 기초 문법',
        'Python Web Scraping',
        'SQL for Beginners',
        None,
        'Automate Boring Stuff with Python'
    ],
    'published_time': [
        '2020-05-15', '2019-12-01', '2020-04-02', '2021-01-20', '2022-03-10',
        '2018-06-30', '2020-03-31', '2023-08-11', '2021-05-01', '2022-11-20'
    ],
    'price': [32000, 28000, 38000, 25000, 18000, 22000, 30000, 20000, 15000, 35000]
}).to_csv("data/exam12_t1_01.csv", index=False)
`,
      starter: `import pandas as pd
import numpy as np

df = pd.read_csv("data/exam12_t1_01.csv")
`,
      answer: "3",
      solution: `import pandas as pd
df = pd.read_csv("data/exam12_t1_01.csv")

df['published_time'] = pd.to_datetime(df['published_time'])
df = df.set_index('published_time')
df2 = df.loc[df.index > '2020-04-01']

cond_python = df2['title'].str.contains('python', case=False, na=False)
result = df2.loc[cond_python]
print(result)
print(len(result))`
    },
    {
      id: "exam-12-t1-02",
      category: "12회 기출",
      type: "1유형",
      num: "1유형 2번",
      fileLabel: "data/exam12_t1_02.csv",
      title: "[12회 기출 1유형-2] 그룹별 결측치 대체 후 합동분산",
      desc: "두 개 그룹(A, B) 학생들의 수학 점수 데이터이다. 각 그룹의 결측치(NaN)를 해당 그룹의 결측치를 제외한 평균값으로 대체하고, 결측치 대체 후 두 그룹(A, B)의 수학 점수에 대한 합동분산(Pooled Variance)을 반올림하여 소수점 둘째 자리까지 구하시오.",
      dataInfo: "- data/exam12_t1_02.csv (10행 2열)<br>- 컬럼: group(A, B), score(결측 포함)",
      setupPy: `import os, numpy as np, pandas as pd
os.makedirs("data", exist_ok=True)
pd.DataFrame({
    'group': ['A', 'A', 'A', 'A', 'A', 'B', 'B', 'B', 'B', 'B'],
    'score': [85, 90, np.nan, 78, 88, 70, 75, 80, np.nan, 65]
}).to_csv("data/exam12_t1_02.csv", index=False)
`,
      starter: `import pandas as pd
import numpy as np

df = pd.read_csv("data/exam12_t1_02.csv")
`,
      answer: "25.97",
      solution: `import pandas as pd
df = pd.read_csv("data/exam12_t1_02.csv")

df['score'] = df['score'].fillna(df.groupby('group')['score'].transform('mean'))
df_a = df[df['group'] == 'A']
df_b = df[df['group'] == 'B']

n1, n2 = len(df_a), len(df_b)
s1_sq, s2_sq = df_a['score'].var(), df_b['score'].var()

pooled_var = ((n1 - 1) * s1_sq + (n2 - 1) * s2_sq) / (n1 + n2 - 2)
print(round(pooled_var, 2))`
    },
    {
      id: "exam-12-t1-03",
      category: "12회 기출",
      type: "1유형",
      num: "1유형 3번",
      fileLabel: "data/exam12_t1_03.csv",
      title: "[12회 기출 1유형-3] 밀린 컬럼 데이터 복원 및 통계 계산",
      desc: "모 대학교 학생 20명의 학적 정보 데이터셋이다. 복수전공을 이수한 학생의 경우 age 컬럼에 복수전공명이 들어가며 뒤쪽 데이터(age, score)가 한 칸씩 밀려 extra 컬럼까지 저장되어 있다. 밀린 데이터를 원래 컬럼 위치(age, score)로 복원한 후, (1) 전체 학생의 점수(score) 평균값을 소수점 버림하여 정수형으로 구한 값을 A, (2) 단일전공 학생 수와 복수전공 학생 수 차이의 절댓값을 B라고 할 때, A + B 값을 정수형으로 구하시오.",
      dataInfo: "- data/exam12_t1_03.csv (20행 5열)<br>- 컬럼: student_id, major, age, score, extra(결측 포함)",
      setupPy: `import os, numpy as np, pandas as pd
os.makedirs("data", exist_ok=True)
np.random.seed(42)
_n = 20
_majors = ['컴퓨터공학과', '통계학과', '경영학과', '화학공학과']
_sid = [f"2026_{i:03d}" for i in range(1, _n + 1)]
_major = np.random.choice(_majors, size=_n)
_age = np.random.randint(20, 27, size=_n)
_score = np.random.randint(60, 100, size=_n)
_double_idx = [2, 5, 7, 10, 13, 16, 18]
_rows = []
for _i in range(_n):
    if _i in _double_idx:
        _sec = np.random.choice([m for m in _majors if m != _major[_i]])
        _rows.append([_sid[_i], _major[_i], _sec, _age[_i], _score[_i]])
    else:
        _rows.append([_sid[_i], _major[_i], _age[_i], _score[_i], np.nan])
pd.DataFrame(_rows, columns=['student_id', 'major', 'age', 'score', 'extra']).to_csv("data/exam12_t1_03.csv", index=False)
`,
      starter: `import pandas as pd
import numpy as np

df = pd.read_csv("data/exam12_t1_03.csv")
`,
      answer: "81",
      solution: `import pandas as pd
df = pd.read_csv("data/exam12_t1_03.csv")

cond1 = df['extra'].notna()
df['second_major'] = None
df.loc[cond1, 'second_major'] = df.loc[cond1, 'age']
df.loc[cond1, 'age'] = df.loc[cond1, 'score']
df.loc[cond1, 'score'] = df.loc[cond1, 'extra']

A = int(df['score'].astype(float).mean())
single_major = df['second_major'].isna().sum()
double_major = df['second_major'].notna().sum()
B = abs(single_major - double_major)

print('A:', A, 'B:', B, 'A+B:', A + B)`
    },
    {
      id: "exam-12-t2-01",
      category: "12회 기출",
      type: "2유형",
      num: "2유형 1번",
      fileLabel: "data/exam12_cost_train.csv",
      title: "[12회 기출 2유형] 설비 유지비용(cost) 예측 (RMSLE)",
      desc: "제공된 학습용 데이터(train)를 활용하여 설비의 유지보수 비용(cost)을 예측하는 회귀 모형을 개발하고, 평가용 데이터(test)에 적용한 예측값을 result.csv('pred' 컬럼)로 저장하시오. (평가지표: RMSLE / 예측값에 음수 불가)",
      dataInfo: "- data/exam12_cost_train.csv (210행 7열), data/exam12_cost_test.csv (90행 6열)<br>- 컬럼: equipment_id, temperature, operating_hours, vibration, pressure, lubricant_quality, cost<br>- 실습 완료 후 result.csv 행 개수(90) 또는 '완료'를 입력해 완료 처리하세요.",
      setupPy: `import os, numpy as np, pandas as pd
os.makedirs("data", exist_ok=True)
np.random.seed(42)
_n = 300
_temp = np.round(np.random.normal(75, 12, size=_n).clip(40, 115), 1)
_hours = np.round(np.random.uniform(50, 2000, size=_n), 1)
_vib = np.round(np.random.normal(2.5, 0.8, size=_n) + (_hours / 1500.0), 2)
_press = np.round(np.random.normal(40, 6, size=_n).clip(20, 60), 1)
_lub = np.round(np.clip(np.random.normal(70, 15, size=_n) - (_hours / 80.0), 10, 100), 1)
_noise = np.random.normal(0, 10, size=_n)
_cost = np.round(np.clip(
    0.15 * _hours + 1.5 * (_temp - 60) + 15.0 * _vib + 1.2 * np.abs(_press - 40) - 1.5 * (_lub - 50) - 55 + _noise,
    0.5, 500.0
), 1)
_data = pd.DataFrame({
    "equipment_id": [f"EQ_{i:04d}" for i in range(1, _n + 1)],
    "temperature": _temp,
    "operating_hours": _hours,
    "vibration": _vib,
    "pressure": _press,
    "lubricant_quality": _lub,
    "cost": _cost
})
_shuffled = _data.sample(frac=1, random_state=42).reset_index(drop=True)
_shuffled.iloc[:210].to_csv("data/exam12_cost_train.csv", index=False)
_shuffled.iloc[210:].drop(columns=["cost"]).to_csv("data/exam12_cost_test.csv", index=False)
`,
      starter: `import pandas as pd
import numpy as np

train = pd.read_csv("data/exam12_cost_train.csv")
test = pd.read_csv("data/exam12_cost_test.csv")
`,
      answer: "90",
      answers: ["90", "완료"],
      solution: `import pandas as pd
import numpy as np
from sklearn.model_selection import cross_val_score
from sklearn.ensemble import RandomForestRegressor

train = pd.read_csv("data/exam12_cost_train.csv")
test = pd.read_csv("data/exam12_cost_test.csv")

x_train = train.drop(['equipment_id', 'cost'], axis=1)
y_train = train['cost']
x_test = test.drop(['equipment_id'], axis=1)

# log1p 변환 후 RMSE 검증 (= 원 스케일 RMSLE)
y_train_log = np.log1p(y_train)
model = RandomForestRegressor(random_state=26)
rmsle = -cross_val_score(model, x_train, y_train_log, cv=10, scoring='neg_root_mean_squared_error')
print('CV RMSLE:', rmsle.mean())

model.fit(x_train, y_train_log)
pred = np.maximum(np.expm1(model.predict(x_test)), 0)
pd.DataFrame({'pred': pred}).to_csv("result.csv", index=False)

df2 = pd.read_csv("result.csv")
print('행 개수:', len(df2))
print(df2.head())`
    },
    {
      id: "exam-12-t3-01",
      category: "12회 기출",
      type: "3유형",
      num: "3유형 1-1번",
      fileLabel: "data/exam12_t3_01.csv",
      title: "[12회 기출 3유형 1-1] 단일표본 t-검정 p-value",
      desc: "A, B 두 그룹 인원의 혈압 데이터셋이다. A그룹 혈압의 평균이 120이라고 할 수 있는지 양측 단일표본 t-test를 진행하고 p-value 값을 반올림하여 소수점 넷째자리까지 구하시오.",
      dataInfo: "- data/exam12_t3_01.csv (13행 2열: A, B)",
      setupPy: SETUP_T3_01,
      starter: `import pandas as pd
import numpy as np
from scipy import stats

df = pd.read_csv("data/exam12_t3_01.csv")
`,
      answer: "0.0007",
      solution: `import pandas as pd
from scipy import stats

df = pd.read_csv("data/exam12_t3_01.csv")
statistic, pvalue = stats.ttest_1samp(df['A'], popmean=120, alternative='two-sided')
print('statistic:', round(statistic, 4), 'p-value:', round(pvalue, 4))`
    },
    {
      id: "exam-12-t3-02",
      category: "12회 기출",
      type: "3유형",
      num: "3유형 1-2번",
      fileLabel: "data/exam12_t3_01.csv",
      title: "[12회 기출 3유형 1-2] 독립표본 t-검정 p-value",
      desc: "A, B 두 그룹의 혈압 평균이 같다고 할 수 있는지 (등분산 가정 하에) 독립표본 t-test를 진행하여 p-value 값을 반올림하여 소수점 넷째자리까지 구하시오.",
      dataInfo: "- data/exam12_t3_01.csv (13행 2열: A, B)",
      setupPy: SETUP_T3_01,
      starter: `import pandas as pd
import numpy as np
from scipy import stats

df = pd.read_csv("data/exam12_t3_01.csv")
`,
      answer: "0.4207",
      solution: `import pandas as pd
from scipy import stats

df = pd.read_csv("data/exam12_t3_01.csv")
print('등분산 검정:', stats.bartlett(df['A'], df['B']))
statistic, pvalue = stats.ttest_ind(df['A'], df['B'], equal_var=True, alternative='two-sided')
print('statistic:', round(statistic, 4), 'p-value:', round(pvalue, 4))`
    },
    {
      id: "exam-12-t3-03",
      category: "12회 기출",
      type: "3유형",
      num: "3유형 1-3번",
      fileLabel: "data/exam12_t3_01.csv",
      title: "[12회 기출 3유형 1-3] 독립표본 t-검정 95% 신뢰구간",
      desc: "1-2에서 진행한 독립표본 t-test 후 모평균 차이(A - B)에 대한 95% 신뢰구간의 하한과 상한을 반올림하여 소수점 넷째자리까지 각각 구하시오.",
      dataInfo: "- data/exam12_t3_01.csv (13행 2열: A, B)",
      setupPy: SETUP_T3_01,
      starter: `import pandas as pd
import numpy as np
from scipy import stats

df = pd.read_csv("data/exam12_t3_01.csv")
`,
      answer: "-7.5975 17.5975",
      fields: [
        { label: "신뢰구간 하한", placeholder: "소수점 넷째 자리", answer: "-7.5975" },
        { label: "신뢰구간 상한", placeholder: "소수점 넷째 자리", answer: "17.5975" }
      ],
      solution: `import pandas as pd
from scipy import stats

df = pd.read_csv("data/exam12_t3_01.csv")
res = stats.ttest_ind(df['A'], df['B'], equal_var=True, alternative='two-sided')
diff = df['A'].mean() - df['B'].mean()
se = abs(diff / res.statistic)
dof = len(df['A']) + len(df['B']) - 2
t_crit = stats.t.ppf(0.975, df=dof)

ci_low = diff - t_crit * se
ci_high = diff + t_crit * se
print(round(ci_low, 4), round(ci_high, 4))`
    },
    {
      id: "exam-12-t3-04",
      category: "12회 기출",
      type: "3유형",
      num: "3유형 2-1번",
      fileLabel: "data/exam12_t3_02.csv",
      title: "[12회 기출 3유형 2-1] 로지스틱 회귀 - bmi 오즈비",
      desc: "보건소 검진 대상자의 당뇨병 유무(diabetes: 1=당뇨, 0=정상)를 종속변수로, 나머지 변수를 독립변수로 하는 로지스틱 회귀모형을 만들고 bmi 변수의 오즈비를 반올림하여 소수점 둘째자리까지 구하시오.",
      dataInfo: "- data/exam12_t3_02.csv (100행 4열: age, bmi, blood_sugar, diabetes)",
      setupPy: SETUP_T3_02,
      starter: `import pandas as pd
import numpy as np
import statsmodels.api as sm

df = pd.read_csv("data/exam12_t3_02.csv")
`,
      answer: "1.67",
      solution: `import pandas as pd
import numpy as np
import statsmodels.api as sm

df = pd.read_csv("data/exam12_t3_02.csv")
x_train = sm.add_constant(df[['age', 'bmi', 'blood_sugar']])
y_train = df['diabetes']

model_logit = sm.Logit(y_train, x_train).fit()
print(model_logit.summary())
print('bmi 오즈비:', round(np.exp(model_logit.params['bmi']), 2))`
    },
    {
      id: "exam-12-t3-05",
      category: "12회 기출",
      type: "3유형",
      num: "3유형 2-2번",
      fileLabel: "data/exam12_t3_02.csv",
      title: "[12회 기출 3유형 2-2] 로지스틱 회귀 - 신규 데이터 당뇨 확률",
      desc: "위 로지스틱 회귀모형에서 age=45, bmi=30, blood_sugar=130일 때 당뇨병 유무 확률을 반올림하여 소수점 둘째자리까지 구하시오.",
      dataInfo: "- data/exam12_t3_02.csv (100행 4열: age, bmi, blood_sugar, diabetes)",
      setupPy: SETUP_T3_02,
      starter: `import pandas as pd
import numpy as np
import statsmodels.api as sm

df = pd.read_csv("data/exam12_t3_02.csv")
`,
      answer: "0.85",
      solution: `import pandas as pd
import statsmodels.api as sm

df = pd.read_csv("data/exam12_t3_02.csv")
x_train = sm.add_constant(df[['age', 'bmi', 'blood_sugar']])
y_train = df['diabetes']

model_logit = sm.Logit(y_train, x_train).fit()
new_data = pd.DataFrame({'const': [1], 'age': [45], 'bmi': [30], 'blood_sugar': [130]})
pred = model_logit.predict(new_data)
print('당뇨 확률:', round(pred.iloc[0], 2))`
    },
    {
      id: "exam-12-t3-06",
      category: "12회 기출",
      type: "3유형",
      num: "3유형 2-3번",
      fileLabel: "data/exam12_t3_02.csv",
      title: "[12회 기출 3유형 2-3] 로지스틱 회귀 - 임계값 0.3 정확도",
      desc: "위 로지스틱 회귀모형을 학습 데이터에 적용하여 예측 확률이 0.3 이상이면 1, 미만이면 0으로 분류했을 때 정확도(Accuracy)를 반올림하여 소수점 둘째자리까지 구하시오.",
      dataInfo: "- data/exam12_t3_02.csv (100행 4열: age, bmi, blood_sugar, diabetes)",
      setupPy: SETUP_T3_02,
      starter: `import pandas as pd
import numpy as np
import statsmodels.api as sm

df = pd.read_csv("data/exam12_t3_02.csv")
`,
      answer: "0.84",
      solution: `import pandas as pd
import numpy as np
import statsmodels.api as sm
from sklearn.metrics import accuracy_score

df = pd.read_csv("data/exam12_t3_02.csv")
x_train = sm.add_constant(df[['age', 'bmi', 'blood_sugar']])
y_train = df['diabetes']

model_logit = sm.Logit(y_train, x_train).fit()
y_prob = model_logit.predict(x_train)
y_pred = np.where(y_prob >= 0.3, 1, 0)
print('정확도:', round(accuracy_score(y_train, y_pred), 2))`
    }
  ];

  window.PROBLEM_SETS.push(...exam12Problems);
})();