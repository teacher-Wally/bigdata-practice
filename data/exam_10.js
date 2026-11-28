window.PROBLEM_SETS = window.PROBLEM_SETS || [];

(function () {
  const SETUP_T1_02 = `import os, pandas as pd
os.makedirs("data", exist_ok=True)
pd.DataFrame({
    "date": [
        "2025/01/15", "2025/01/28", "2025/01/30",
        "2025/02/03", "2025/02/14", "2025/02/21",
        "2025/03/05", "2025/03/12", "2025/03/25",
        "2025/04/02", "2025/04/15", "2025/04/28",
        "2025/05/06", "2025/05/18", "2025/05/27"
    ],
    "category": [
        "coffee", "coffee", "smoothie",
        "coffee", "smoothie", "tea",
        "smoothie", "coffee", "coffee",
        "coffee", "smoothie", "tea",
        "coffee", "smoothie", "tea"
    ],
    "item": [
        "latte", "americano", "mango",
        "latte", "mango", "earl grey",
        "mango", "americano", "americano",
        "latte", "strawberry", "earl grey",
        "americano", "mango", "green tea"
    ],
    "price": [
        70, 60, 70,
        80, 90, 70,
        100, 50, 30,
        90, 80, 50,
        60, 60, 40
    ]
}).to_csv("data/exam10_t1_02.csv", index=False)
`;

  const SETUP_T3_TURNOVER = `import os, numpy as np, pandas as pd
os.makedirs("data", exist_ok=True)
np.random.seed(42)
_n = 50
_df = pd.DataFrame({
    'years': np.random.randint(1, 21, _n),
    'salary': np.random.normal(70, 15, _n).clip(30, 120).round(1),
    'age': np.random.randint(22, 61, _n),
    'workload': np.random.randint(1, 11, _n),
    'satisfaction': np.random.randint(1, 11, _n),
    'promotions': np.random.randint(0, 6, _n),
    'trainings': np.random.randint(0, 11, _n)
})
_p = (
    0.5
    - 0.03 * _df['years']
    - 0.02 * _df['satisfaction']
    + 0.03 * _df['workload']
    - 0.01 * _df['promotions']
)
_p = np.clip(_p, 0.05, 0.9)
_df['target'] = np.random.binomial(1, _p)
_df.to_csv("data/exam10_t3_01.csv", index=False)
`;

  const SETUP_T3_DIABETES = `import os, pandas as pd
from sklearn.datasets import load_diabetes
os.makedirs("data", exist_ok=True)
_dia = load_diabetes()
_dfx = pd.DataFrame(_dia.data, columns=_dia.feature_names)
_x = _dfx[['s1', 's2', 's3', 's4', 's5', 's6']]
_y = pd.DataFrame(_dia.target, columns=['target'])
_df = pd.concat([_x, _y], axis=1).iloc[:300]
_df.to_csv("data/exam10_t3_02.csv", index=False)
`;

  const exam10Problems = [
    {
      id: "exam-10-t1-01",
      category: "10회 기출",
      type: "1유형",
      num: "1유형 1번",
      fileLabel: "data/exam10_t1_01.csv",
      title: "[10회 기출 1유형-1] 과목별 소주제 정답률 순위",
      desc: "학생들의 과목별 소주제에 대한 채점 데이터이다. 소주제별 정답률(정답수/전체)을 확인하고, 세번째로 높은 정답률 값을 구하시오. (※ 정답여부 컬럼의 1은 정답, 0은 오답이며 반올림하여 소수점 둘째자리까지 구하시오)",
      dataInfo: "- data/exam10_t1_01.csv (20행 4열)<br>- 컬럼: 학생ID, 과목, 소주제, 정답여부(1=정답, 0=오답)",
      setupPy: `import os, pandas as pd
os.makedirs("data", exist_ok=True)
_students = list(range(1, 21))
_records = []
_idx = 0
_info = [
    ("국어", "국어_독해", 5, 5),
    ("국어", "국어_문법", 5, 3),
    ("수학", "수학_미적분", 6, 5),
    ("수학", "수학_기하", 4, 2)
]
for _subj, _topic, _total, _correct in _info:
    _used = _students[_idx:_idx + _total]
    _idx += _total
    if len(_used) < _total:
        _used += _students[:_total - len(_used)]
    _ans_list = [1] * _correct + [0] * (_total - _correct)
    for _sid, _ans in zip(_used, _ans_list):
        _records.append({"학생ID": _sid, "과목": _subj, "소주제": _topic, "정답여부": _ans})
pd.DataFrame(_records).to_csv("data/exam10_t1_01.csv", index=False)
`,
      starter: `import pandas as pd
import numpy as np

df = pd.read_csv("data/exam10_t1_01.csv")
`,
      answer: "0.6",
      answers: ["0.6", "0.60"],
      solution: `import pandas as pd
df = pd.read_csv("data/exam10_t1_01.csv")

result = df.groupby(['과목', '소주제'])['정답여부'].agg(['count', 'sum', 'mean'])
print(result.sort_values('mean', ascending=False))
print(round(result['mean'].sort_values(ascending=False).iloc[2], 2))`
    },
    {
      id: "exam-10-t1-02a",
      category: "10회 기출",
      type: "1유형",
      num: "1유형 2-1번",
      fileLabel: "data/exam10_t1_02.csv",
      title: "[10회 기출 1유형-2-1] 연도별 월별 총 매출가격 2위",
      desc: "어느 카페의 날짜별 매출액(단위:만원) 데이터이다. 각 연도의 월별로 총 매출가격을 구하고 두번째로 높은 값을 구하시오.",
      dataInfo: "- data/exam10_t1_02.csv (15행 4열)<br>- 컬럼: date, category, item, price",
      setupPy: SETUP_T1_02,
      starter: `import pandas as pd
import numpy as np

df = pd.read_csv("data/exam10_t1_02.csv")
`,
      answer: "220",
      solution: `import pandas as pd
df = pd.read_csv("data/exam10_t1_02.csv")

df['date'] = pd.to_datetime(df['date'])
df['year'] = df['date'].dt.year
df['month'] = df['date'].dt.month

result = df.groupby(['year', 'month'])['price'].sum().reset_index(name='price_sum')
result = result.sort_values('price_sum', ascending=False)
print(result)
print(result.iloc[1]['price_sum'])`
    },
    {
      id: "exam-10-t1-02b",
      category: "10회 기출",
      type: "1유형",
      num: "1유형 2-2번",
      fileLabel: "data/exam10_t1_02.csv",
      title: "[10회 기출 1유형-2-2] 4위 연월의 카테고리별 최대 매출액",
      desc: "1-2, 1번에서 네번째로 총 매출가격이 높은 연,월에서 음료 category 그룹별 총 매출액을 구하고, 총 매출액이 가장 큰 값을 구하시오.",
      dataInfo: "- data/exam10_t1_02.csv (15행 4열)<br>- 컬럼: date, category, item, price",
      setupPy: SETUP_T1_02,
      starter: `import pandas as pd
import numpy as np

df = pd.read_csv("data/exam10_t1_02.csv")
`,
      answer: "100",
      solution: `import pandas as pd
df = pd.read_csv("data/exam10_t1_02.csv")

df['date'] = pd.to_datetime(df['date'])
df['year'] = df['date'].dt.year
df['month'] = df['date'].dt.month

# 4번째로 총 매출가격이 높은 연,월: 2025년 3월
df2 = df[(df['year'] == 2025) & (df['month'] == 3)]
result2 = df2.groupby('category')['price'].sum()
print(result2)
print(result2.max())`
    },
    {
      id: "exam-10-t1-03",
      category: "10회 기출",
      type: "1유형",
      num: "1유형 3번",
      fileLabel: "data/exam10_t1_03.csv",
      title: "[10회 기출 1유형-3] 스팸/정상 문자 평균 단어수 차이",
      desc: "스팸 문자와 관련된 데이터셋이다. '내용' 컬럼에서 띄어쓰기를 기준으로 각 행의 단어수를 카운트한 다음 spam 데이터의 평균 단어수에서 ham 데이터의 평균 단어수를 뺀 값을 절대값으로 구하시오. (단, 정답은 반올림하여 소수점 둘째자리까지 구하시오)",
      dataInfo: "- data/exam10_t1_03.csv (6행 2열)<br>- 컬럼: spam(spam/ham), 내용",
      setupPy: `import os, pandas as pd
os.makedirs("data", exist_ok=True)
pd.DataFrame({
    "spam": ["spam", "ham", "spam", "ham", "ham", "spam"],
    "내용": [
        "WIN $$$ now!!! Click here: http://bit.ly/abc",
        "Hey, are you coming to the meeting at 3pm?",
        "URGENT: You have won a prize. Call 123-456-7890 now!",
        "Lunch tmr? Let's try that new place.",
        "Ok see you soon :)",
        "Limited-time offer!!! 50% OFF >>> reply YES"
    ]
}).to_csv("data/exam10_t1_03.csv", index=False)
`,
      starter: `import pandas as pd
import numpy as np

df = pd.read_csv("data/exam10_t1_03.csv")
`,
      answer: "0.33",
      solution: `import pandas as pd
df = pd.read_csv("data/exam10_t1_03.csv")

df['단어수'] = df['내용'].str.split().str.len()
result = df.groupby('spam')['단어수'].mean()
print(result)
print(round(abs(result['spam'] - result['ham']), 2))`
    },
    {
      id: "exam-10-t2-01",
      category: "10회 기출",
      type: "2유형",
      num: "2유형 1번",
      fileLabel: "data/exam10_gas_train.csv",
      title: "[10회 기출 2유형] 상권별 가스연비 예측 (RMSE)",
      desc: "제공된 학습용 데이터(train)를 활용하여 상권의 가스연비를 예측하는 회귀 모형을 개발하고, 평가용 데이터(test)에 적용한 예측값을 result.csv('pred' 컬럼)로 저장하시오. (평가지표: RMSE / 종속변수 가스연비=0은 결측치로 간주)",
      dataInfo: "- data/exam10_gas_train.csv (210행 8열), data/exam10_gas_test.csv (90행 7열)<br>- 컬럼: 상권ID, 상권유형, 점포수, 평균매장면적, 유동인구, 경쟁점포수, 평균임대료, 가스연비<br>- 실습 완료 후 result.csv 행 개수(90) 또는 '완료'를 입력해 완료 처리하세요.",
      setupPy: `import os, numpy as np, pandas as pd
os.makedirs("data", exist_ok=True)
np.random.seed(42)
_n = 300
_type = np.random.choice(["주거혼합상권", "오피스상권", "대학가상권", "역세권상권"], size=_n, p=[0.35, 0.25, 0.2, 0.2])
_stores = np.random.randint(20, 300, size=_n)
_area = np.round(np.random.normal(65, 20, size=_n).clip(20, 200), 1)
_pop = np.round(np.random.normal(12000, 4000, size=_n).clip(1500, 40000), 0)
_comp = np.clip((_stores * np.random.uniform(0.2, 0.8, size=_n)).astype(int), 5, None)
_rent = np.round(np.random.normal(350, 120, size=_n).clip(80, 1000), 1)
_noise = np.random.normal(0, 1.8, size=_n)
_gas = np.clip(20 - 0.0003 * _pop - 0.004 * _rent - 0.01 * _comp + 0.02 * _area + _noise, 4, 28)
_data = pd.DataFrame({
    "상권ID": np.arange(1, _n + 1),
    "상권유형": _type,
    "점포수": _stores,
    "평균매장면적": _area,
    "유동인구": _pop.astype(int),
    "경쟁점포수": _comp,
    "평균임대료": _rent,
    "가스연비": np.round(_gas, 2)
})
_shuffled = _data.sample(frac=1, random_state=42).reset_index(drop=True)
_train = _shuffled.iloc[:210].copy()
_test = _shuffled.iloc[210:].drop(columns=["가스연비"]).copy()
_zero_idx = np.random.choice(_train.index, size=10, replace=False)
_train.loc[_zero_idx, "가스연비"] = 0.0
_train.to_csv("data/exam10_gas_train.csv", index=False)
_test.to_csv("data/exam10_gas_test.csv", index=False)
`,
      starter: `import pandas as pd
import numpy as np

train = pd.read_csv("data/exam10_gas_train.csv")
test = pd.read_csv("data/exam10_gas_test.csv")
`,
      answer: "90",
      answers: ["90", "완료"],
      solution: `import pandas as pd
import numpy as np
from sklearn.model_selection import cross_val_score
from sklearn.ensemble import RandomForestRegressor

train = pd.read_csv("data/exam10_gas_train.csv")
test = pd.read_csv("data/exam10_gas_test.csv")

# y=0(결측치)을 0 제외 중앙값으로 대체
y_median = train.loc[train['가스연비'] != 0, '가스연비'].median()
train2 = train.copy()
train2['가스연비'] = np.where(train2['가스연비'] == 0, y_median, train2['가스연비'])

x_train = pd.get_dummies(train2.drop(['상권ID', '가스연비'], axis=1), dtype=int)
y_train = train2['가스연비']
x_test = pd.get_dummies(test.drop(['상권ID'], axis=1), dtype=int).reindex(columns=x_train.columns, fill_value=0)

model = RandomForestRegressor(random_state=26)
rmse = -cross_val_score(model, x_train, y_train, cv=10, scoring='neg_root_mean_squared_error')
print('CV RMSE:', rmse.mean())

model.fit(x_train, y_train)
y_result = model.predict(x_test)
pd.DataFrame({'pred': y_result}).to_csv("result.csv", index=False)

df2 = pd.read_csv("result.csv")
print('행 개수:', len(df2))
print(df2.head())`
    },
    {
      id: "exam-10-t3-01",
      category: "10회 기출",
      type: "3유형",
      num: "3유형 1-1번",
      fileLabel: "data/exam10_t3_01.csv",
      title: "[10회 기출 3유형 1-1] 로지스틱 회귀 - 유의한 변수 회귀계수",
      desc: "직원의 이직 여부(target: 1=이직, 0=재직중)를 종속변수로, 나머지 모든 변수를 독립변수로 하여 로지스틱 회귀분석을 진행하고 유의한 변수의 회귀계수를 구하시오. (반올림하여 소수점 둘째자리까지 구하시오)",
      dataInfo: "- data/exam10_t3_01.csv (50행 8열)<br>- 컬럼: years, salary, age, workload, satisfaction, promotions, trainings, target",
      setupPy: SETUP_T3_TURNOVER,
      starter: `import pandas as pd
import numpy as np
import statsmodels.api as sm

df = pd.read_csv("data/exam10_t3_01.csv")
`,
      answer: "-0.55",
      solution: `import pandas as pd
import statsmodels.api as sm

df = pd.read_csv("data/exam10_t3_01.csv")
x_train = sm.add_constant(df.drop('target', axis=1))
y_train = df['target']

model_logit = sm.Logit(y_train, x_train).fit()
print(model_logit.summary())
print('years 회귀계수:', round(model_logit.params['years'], 2))`
    },
    {
      id: "exam-10-t3-02",
      category: "10회 기출",
      type: "3유형",
      num: "3유형 1-2번",
      fileLabel: "data/exam10_t3_01.csv",
      title: "[10회 기출 3유형 1-2] 로지스틱 회귀 - salary 오즈비",
      desc: "위 로지스틱 회귀모형에서 salary 변수의 오즈비(Odds Ratio)를 반올림하여 소수점 둘째자리까지 구하시오.",
      dataInfo: "- data/exam10_t3_01.csv (50행 8열)<br>- 컬럼: years, salary, age, workload, satisfaction, promotions, trainings, target",
      setupPy: SETUP_T3_TURNOVER,
      starter: `import pandas as pd
import numpy as np
import statsmodels.api as sm

df = pd.read_csv("data/exam10_t3_01.csv")
`,
      answer: "0.97",
      solution: `import pandas as pd
import numpy as np
import statsmodels.api as sm

df = pd.read_csv("data/exam10_t3_01.csv")
x_train = sm.add_constant(df.drop('target', axis=1))
y_train = df['target']

model_logit = sm.Logit(y_train, x_train).fit()
odds_ratio = np.exp(model_logit.params['salary'])
print('salary 오즈비:', round(odds_ratio, 2))`
    },
    {
      id: "exam-10-t3-03",
      category: "10회 기출",
      type: "3유형",
      num: "3유형 1-3번",
      fileLabel: "data/exam10_t3_01.csv",
      title: "[10회 기출 3유형 1-3] 로지스틱 회귀 - 신규 데이터 이직확률 예측",
      desc: "years=5, salary=80, age=32, workload=7, satisfaction=4, promotions=1, trainings=3 인 직원의 이직확률을 반올림하여 소수점 둘째자리까지 구하시오.",
      dataInfo: "- data/exam10_t3_01.csv (50행 8열)<br>- 컬럼: years, salary, age, workload, satisfaction, promotions, trainings, target",
      setupPy: SETUP_T3_TURNOVER,
      starter: `import pandas as pd
import numpy as np
import statsmodels.api as sm

df = pd.read_csv("data/exam10_t3_01.csv")
`,
      answer: "0.32",
      solution: `import pandas as pd
import statsmodels.api as sm

df = pd.read_csv("data/exam10_t3_01.csv")
x_train = sm.add_constant(df.drop('target', axis=1))
y_train = df['target']

model_logit = sm.Logit(y_train, x_train).fit()
new_data = pd.DataFrame({
    'const': [1],
    'years': [5], 'salary': [80], 'age': [32],
    'workload': [7], 'satisfaction': [4],
    'promotions': [1], 'trainings': [3]
})
pred = model_logit.predict(new_data)
print('예측 이직확률:', round(pred.iloc[0], 2))`
    },
    {
      id: "exam-10-t3-04",
      category: "10회 기출",
      type: "3유형",
      num: "3유형 2-1번",
      fileLabel: "data/exam10_t3_02.csv",
      title: "[10회 기출 3유형 2-1] 다중선형회귀 - 절편 제외 회귀계수 합",
      desc: "질병의 진행정도(target)를 종속변수로, s1~s6을 독립변수로 사용하여 다중선형회귀 모델을 만들고 절편을 제외한 모든 회귀계수의 합을 반올림하여 소수점 둘째자리까지(또는 정수로) 구하시오.",
      dataInfo: "- data/exam10_t3_02.csv (300행 7열: s1~s6, target)",
      setupPy: SETUP_T3_DIABETES,
      starter: `import pandas as pd
import numpy as np
import statsmodels.api as sm

df = pd.read_csv("data/exam10_t3_02.csv")
`,
      answer: "1049",
      answers: ["1049", "1049.0", "1049.00"],
      solution: `import pandas as pd
import statsmodels.api as sm

df = pd.read_csv("data/exam10_t3_02.csv")
x_train = sm.add_constant(df.drop('target', axis=1))
y_train = df['target']

model = sm.OLS(y_train, x_train).fit()
print(model.summary())
print('절편 제외 회귀계수 합:', round(model.params.drop('const').sum(), 2))`
    },
    {
      id: "exam-10-t3-05",
      category: "10회 기출",
      type: "3유형",
      num: "3유형 2-2번",
      fileLabel: "data/exam10_t3_02.csv",
      title: "[10회 기출 3유형 2-2] 다중선형회귀 - 유의한 변수 결정계수(Rsq)",
      desc: "2-1번 모델에서 통계적으로 유의한 변수(s5, s6)만 이용해 다시 다중선형회귀분석을 진행하고 모델의 결정계수(Rsq) 값을 반올림하여 소수점 둘째자리까지 구하시오.",
      dataInfo: "- data/exam10_t3_02.csv (300행 7열: s1~s6, target)",
      setupPy: SETUP_T3_DIABETES,
      starter: `import pandas as pd
import numpy as np
import statsmodels.api as sm

df = pd.read_csv("data/exam10_t3_02.csv")
`,
      answer: "0.35",
      answers: ["0.35", "0.355"],
      solution: `import pandas as pd
import statsmodels.api as sm

df = pd.read_csv("data/exam10_t3_02.csv")
x_train = sm.add_constant(df[['s5', 's6']])
y_train = df['target']

model = sm.OLS(y_train, x_train).fit()
print(model.summary())
print('R-squared:', round(model.rsquared, 2))`
    },
    {
      id: "exam-10-t3-06",
      category: "10회 기출",
      type: "3유형",
      num: "3유형 2-3번",
      fileLabel: "data/exam10_t3_02.csv",
      title: "[10회 기출 3유형 2-3] 다중선형회귀 - 신규 데이터 예측값",
      desc: "2-2번에서 구한 모델(s5, s6)에 s5=0.03, s6=0.04 값을 대입했을 때의 예측값(target)을 반올림하여 소수점 둘째자리까지 구하시오.",
      dataInfo: "- data/exam10_t3_02.csv (300행 7열: s1~s6, target)",
      setupPy: SETUP_T3_DIABETES,
      starter: `import pandas as pd
import numpy as np
import statsmodels.api as sm

df = pd.read_csv("data/exam10_t3_02.csv")
`,
      answer: "187.83",
      solution: `import pandas as pd
import statsmodels.api as sm

df = pd.read_csv("data/exam10_t3_02.csv")
x_train = sm.add_constant(df[['s5', 's6']])
y_train = df['target']

model = sm.OLS(y_train, x_train).fit()
new_data = pd.DataFrame({'const': [1], 's5': [0.03], 's6': [0.04]})
pred = model.predict(new_data)
print('예측값:', round(pred.iloc[0], 2))`
    }
  ];

  window.PROBLEM_SETS.push(...exam10Problems);
})();