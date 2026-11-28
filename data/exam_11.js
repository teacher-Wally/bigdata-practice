window.PROBLEM_SETS = window.PROBLEM_SETS || [];

(function () {
  const SETUP_T1_01 = `import os, numpy as np, pandas as pd
os.makedirs("data", exist_ok=True)
_countries = [
    "USA", "India", "Russia", "Japan", "Germany",
    "UK", "France", "Italy", "Canada", "Mexico",
    "Korea", "Australia", "Indonesia", "Iran", "SaudiArabia",
    "SouthAfrica", "Turkey", "Argentina", "Spain", "Poland",
    "Thailand", "Vietnam", "Nigeria", "Egypt", "Pakistan",
    "Philippines", "Brazil", "Chile", "Colombia", "Peru",
    "Malaysia", "Netherlands", "Belgium", "Sweden", "Norway",
    "China"
]
_years = list(range(2001, 2022))
np.random.seed(42)
_data = np.random.randint(100, 5000, size=(len(_countries), len(_years)))
_df = pd.DataFrame(_data, index=_countries, columns=_years)
for _y in range(2001, 2011):
    _df.loc["Brazil", _y] = _df[_y].max() + 1000
for _y in range(2011, 2022):
    _df.loc["China", _y] = _df[_y].max() + 1000
_df = _df.reset_index().rename(columns={'index': 'country'})
_df.to_csv("data/exam11_t1_01.csv", index=False)
`;

  const SETUP_T1_03 = `import os, pandas as pd
os.makedirs("data", exist_ok=True)
pd.DataFrame({
    '고객코드': [
        'C000', 'C000', 'C000', 'C000',
        'C001', 'C001', 'C001', 'C001',
        'C002', 'C002', 'C002', 'C002',
        'C003', 'C003', 'C003', 'C003',
        'C004', 'C004', 'C004', 'C004'
    ],
    '거래코드': [
        'T1001', 'C1002', 'F1003', 'T1004',
        'C1005', 'T1006', 'F1007', 'C1008',
        'T1009', 'F1010', 'C1011', 'T1012',
        'F1013', 'C1014', 'T1015', 'F1016',
        'C1017', 'T1018', 'F1019', 'C1020'
    ],
    '매출액': [
        500, 50, 500, 500,
        60, 150, 90, 40,
        110, 70, 30, 160,
        95, 800, 180, 85,
        45, 170, 100, 65
    ]
}).to_csv("data/exam11_t1_03.csv", index=False)
`;

  const SETUP_T3_DIABETES = `import os, numpy as np, pandas as pd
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
}).to_csv("data/exam11_t3_01.csv", index=False)
`;

  const SETUP_T3_AD = `import os, numpy as np, pandas as pd
os.makedirs("data", exist_ok=True)
np.random.seed(42)
_n = 100
_visit = np.random.randint(10, 100, _n)
_duration = np.random.uniform(5, 30, _n)
_noise = np.random.normal(0, 55000, _n)
_ad_cost = 2000 + (2075.945 * _visit) + (50 * _duration) + _noise
pd.DataFrame({
    'visit': _visit,
    'duration': _duration,
    'ad_cost': _ad_cost
}).to_csv("data/exam11_t3_02.csv", index=False)
`;

  const exam11Problems = [
    {
      id: "exam-11-t1-01a",
      category: "11회 기출",
      type: "1유형",
      num: "1유형 1-1번",
      fileLabel: "data/exam11_t1_01.csv",
      title: "[11회 기출 1유형 1-1] 연도별 온실가스 배출량 최다 1위 횟수",
      desc: "연도별(2001~2021) 온실가스 배출 데이터이다. 연도별 배출량 1위를 가장 많이 한 국가의 1위 횟수를 구하시오.",
      dataInfo: "- data/exam11_t1_01.csv (36행 22열)<br>- 컬럼: country, 2001~2021",
      setupPy: SETUP_T1_01,
      starter: `import pandas as pd
import numpy as np

df = pd.read_csv("data/exam11_t1_01.csv")
`,
      answer: "11",
      solution: `import pandas as pd
df = pd.read_csv("data/exam11_t1_01.csv")

count = df.loc[:, '2001':'2021'].idxmax()
result = count.value_counts()
print(result)
print(result.iloc[0])`
    },
    {
      id: "exam-11-t1-01b",
      category: "11회 기출",
      type: "1유형",
      num: "1유형 1-2번",
      fileLabel: "data/exam11_t1_01.csv",
      title: "[11회 기출 1유형 1-2] 1위 국가의 연평균 성장률(CAGR)",
      desc: "1-1에서 구한 국가(China)의 온실가스 배출량의 연평균 성장률(CAGR)을 반올림하여 소수점 셋째자리까지 구하시오. (CAGR 공식: (최종값/최초값)^(1/n) - 1, 최초값은 2001년, 최종값은 2021년, n은 기간(연수))",
      dataInfo: "- data/exam11_t1_01.csv (36행 22열)<br>- 컬럼: country, 2001~2021",
      setupPy: SETUP_T1_01,
      starter: `import pandas as pd
import numpy as np

df = pd.read_csv("data/exam11_t1_01.csv")
`,
      answer: "0.012",
      solution: `import pandas as pd
df = pd.read_csv("data/exam11_t1_01.csv")

china = df[df['country'] == 'China']
start = china['2001'].values[0]
end = china['2021'].values[0]
n = 2021 - 2001
cagr = (end / start) ** (1 / n) - 1
print(round(cagr, 3))`
    },
    {
      id: "exam-11-t1-02",
      category: "11회 기출",
      type: "1유형",
      num: "1유형 2번",
      fileLabel: "data/exam11_t1_02.csv",
      title: "[11회 기출 1유형-2] 최다 결측치 컬럼 대체 후 평균",
      desc: "주어진 데이터셋에서 결측치가 제일 많은 컬럼을 찾고, 해당 컬럼의 결측치를 컬럼의 중앙값으로 대체한 후 컬럼의 평균값을 구하시오. (단, 정답은 반올림하여 소수점 첫째자리까지 구하시오)",
      dataInfo: "- data/exam11_t1_02.csv (20행 5열)<br>- 컬럼: x1, x2, x3, x4, x5 (결측치 포함)",
      setupPy: `import os, numpy as np, pandas as pd
os.makedirs("data", exist_ok=True)
pd.DataFrame({
    'x1': [1, 2, np.nan, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, np.nan, 19, 20],
    'x2': [np.nan, 2, np.nan, 4, 5, np.nan, 7, np.nan, 9, 10, np.nan, 12, 13, np.nan, 15, 16, 17, 18, 19, 20],
    'x3': [1, np.nan, 3, 4, np.nan, 6, 7, 8, np.nan, 10, 11, 12, 13, np.nan, 15, 16, 17, 18, 19, 20],
    'x4': [1, 2, 3, np.nan, 5, 6, 7, 8, 9, np.nan, 11, 12, np.nan, 14, 15, 16, 17, 18, 19, np.nan],
    'x5': [np.nan, 2, np.nan, 4, np.nan, 6, np.nan, 8, np.nan, 10, np.nan, 12, np.nan, 14, np.nan, 16, 17, 18, 19, 20]
}).to_csv("data/exam11_t1_02.csv", index=False)
`,
      starter: `import pandas as pd
import numpy as np

df = pd.read_csv("data/exam11_t1_02.csv")
`,
      answer: "12.5",
      solution: `import pandas as pd
df = pd.read_csv("data/exam11_t1_02.csv")

col = df.isnull().sum().idxmax()
median_val = df[col].median()
df2 = df.copy()
df2[col] = df2[col].fillna(median_val)
print(round(df2[col].mean(), 1))`
    },
    {
      id: "exam-11-t1-03a",
      category: "11회 기출",
      type: "1유형",
      num: "1유형 3-1번",
      fileLabel: "data/exam11_t1_03.csv",
      title: "[11회 기출 1유형 3-1] 주문취소 금액 최대 고객코드",
      desc: "고객별 거래코드 및 매출액 데이터이다. 거래코드가 'C'로 시작하면 주문취소 코드라고 할 때 주문취소 금액(매출액)이 가장 큰 고객의 고객코드를 구하시오.",
      dataInfo: "- data/exam11_t1_03.csv (20행 3열)<br>- 컬럼: 고객코드, 거래코드, 매출액",
      setupPy: SETUP_T1_03,
      starter: `import pandas as pd
import numpy as np

df = pd.read_csv("data/exam11_t1_03.csv")
`,
      answer: "C003",
      solution: `import pandas as pd
df = pd.read_csv("data/exam11_t1_03.csv")

cancel_df = df[df['거래코드'].str.startswith('C')]
cancel_sum = cancel_df.groupby('고객코드')['매출액'].sum()
print(cancel_sum)
print(cancel_sum.idxmax())`
    },
    {
      id: "exam-11-t1-03b",
      category: "11회 기출",
      type: "1유형",
      num: "1유형 3-2번",
      fileLabel: "data/exam11_t1_03.csv",
      title: "[11회 기출 1유형 3-2] 주문취소 차감 후 최대 매출액",
      desc: "주문취소 금액(거래코드가 'C'로 시작)은 음수로 처리하고, 매출액 합계가 가장 큰 고객의 매출액을 구하시오.",
      dataInfo: "- data/exam11_t1_03.csv (20행 3열)<br>- 컬럼: 고객코드, 거래코드, 매출액",
      setupPy: SETUP_T1_03,
      starter: `import pandas as pd
import numpy as np

df = pd.read_csv("data/exam11_t1_03.csv")
`,
      answer: "1450",
      solution: `import pandas as pd
import numpy as np
df = pd.read_csv("data/exam11_t1_03.csv")

df2 = df.copy()
df2['조정매출'] = np.where(df2['거래코드'].str.startswith('C'), -df2['매출액'], df2['매출액'])
result = df2.groupby('고객코드')['조정매출'].sum()
print(result)
print(result.max())`
    },
    {
      id: "exam-11-t2-01",
      category: "11회 기출",
      type: "2유형",
      num: "2유형 1번",
      fileLabel: "data/exam11_game_train.csv",
      title: "[11회 기출 2유형] 게임 유저 숙련도(grade) 분류 (macro F1)",
      desc: "제공된 학습용 데이터(train)를 활용하여 게임 유저의 숙련도(grade: 0, 1, 2 불균형 클래스)를 예측하는 분류 모형을 개발하고, 평가용 데이터(test)에 적용한 예측값을 result.csv('pred' 컬럼)로 저장하시오. (평가지표: macro F1 score)",
      dataInfo: "- data/exam11_game_train.csv (1200행 6열), data/exam11_game_test.csv (300행 5열)<br>- 컬럼: PlayTime, GameLevel, TotalScore, ItemCount, ExpRate, grade<br>- 실습 완료 후 result.csv 행 개수(300) 또는 '완료'를 입력해 완료 처리하세요.",
      setupPy: `import os, numpy as np, pandas as pd
from sklearn.model_selection import train_test_split
os.makedirs("data", exist_ok=True)
np.random.seed(42)
_n = 1500
_df = pd.DataFrame({
    'PlayTime': np.random.uniform(10, 1000, _n),
    'GameLevel': np.random.randint(1, 100, _n),
    'TotalScore': np.random.uniform(100, 50000, _n),
    'ItemCount': np.random.randint(0, 500, _n),
    'ExpRate': np.random.uniform(0, 100, _n)
})
_df['grade'] = np.random.choice([0, 1, 2], size=_n, p=[0.8, 0.15, 0.05])
_tr, _te = train_test_split(_df, train_size=1200, test_size=300, stratify=_df['grade'], random_state=42)
_tr.reset_index(drop=True).to_csv("data/exam11_game_train.csv", index=False)
_te.drop('grade', axis=1).reset_index(drop=True).to_csv("data/exam11_game_test.csv", index=False)
`,
      starter: `import pandas as pd
import numpy as np

train = pd.read_csv("data/exam11_game_train.csv")
test = pd.read_csv("data/exam11_game_test.csv")
`,
      answer: "300",
      answers: ["300", "완료"],
      solution: `import pandas as pd
from sklearn.model_selection import cross_val_score
from sklearn.ensemble import RandomForestClassifier

train = pd.read_csv("data/exam11_game_train.csv")
test = pd.read_csv("data/exam11_game_test.csv")

x_train = train.drop('grade', axis=1)
y_train = train['grade']
x_test = test

model = RandomForestClassifier(random_state=26)
f1 = cross_val_score(model, x_train, y_train, cv=10, scoring='f1_macro')
print('CV macro F1:', f1.mean())

model.fit(x_train, y_train)
y_result = model.predict(x_test)
pd.DataFrame({'pred': y_result}).to_csv("result.csv", index=False)

df2 = pd.read_csv("result.csv")
print('행 개수:', len(df2))
print(df2.head())`
    },
    {
      id: "exam-11-t3-01",
      category: "11회 기출",
      type: "3유형",
      num: "3유형 1-1번",
      fileLabel: "data/exam11_t3_01.csv",
      title: "[11회 기출 3유형 1-1] 로지스틱 회귀 - age 오즈비",
      desc: "당뇨병 유무(diabetes: 1=당뇨, 0=정상)를 종속변수로, 나머지 변수를 독립변수로 하는 로지스틱 회귀모형을 만들고 age 변수의 오즈비를 반올림하여 소수점 둘째자리까지 구하시오.",
      dataInfo: "- data/exam11_t3_01.csv (100행 4열: age, bmi, blood_sugar, diabetes)",
      setupPy: SETUP_T3_DIABETES,
      starter: `import pandas as pd
import numpy as np
import statsmodels.api as sm

df = pd.read_csv("data/exam11_t3_01.csv")
`,
      answer: "1.1",
      answers: ["1.1", "1.10"],
      solution: `import pandas as pd
import numpy as np
import statsmodels.api as sm

df = pd.read_csv("data/exam11_t3_01.csv")
x_train = sm.add_constant(df[['age', 'bmi', 'blood_sugar']])
y_train = df['diabetes']

model_logit = sm.Logit(y_train, x_train).fit()
print(model_logit.summary())
print('age 오즈비:', round(np.exp(model_logit.params['age']), 2))`
    },
    {
      id: "exam-11-t3-02",
      category: "11회 기출",
      type: "3유형",
      num: "3유형 1-2번",
      fileLabel: "data/exam11_t3_01.csv",
      title: "[11회 기출 3유형 1-2] 로지스틱 회귀 - 신규 데이터 당뇨 확률",
      desc: "위 로지스틱 회귀모형에서 age=50, bmi=28, blood_sugar=120일 때 당뇨병 유무 확률을 반올림하여 소수점 둘째자리까지 구하시오.",
      dataInfo: "- data/exam11_t3_01.csv (100행 4열: age, bmi, blood_sugar, diabetes)",
      setupPy: SETUP_T3_DIABETES,
      starter: `import pandas as pd
import numpy as np
import statsmodels.api as sm

df = pd.read_csv("data/exam11_t3_01.csv")
`,
      answer: "0.69",
      solution: `import pandas as pd
import statsmodels.api as sm

df = pd.read_csv("data/exam11_t3_01.csv")
x_train = sm.add_constant(df[['age', 'bmi', 'blood_sugar']])
y_train = df['diabetes']

model_logit = sm.Logit(y_train, x_train).fit()
new_data = pd.DataFrame({'const': [1], 'age': [50], 'bmi': [28], 'blood_sugar': [120]})
pred = model_logit.predict(new_data)
print('당뇨 확률:', round(pred.iloc[0], 2))`
    },
    {
      id: "exam-11-t3-03",
      category: "11회 기출",
      type: "3유형",
      num: "3유형 1-3번",
      fileLabel: "data/exam11_t3_01.csv",
      title: "[11회 기출 3유형 1-3] 로지스틱 회귀 - 임계값 0.5 민감도",
      desc: "위 로지스틱 회귀모형을 학습 데이터에 적용하여 예측 확률이 0.5 이상이면 1, 미만이면 0으로 분류했을 때 민감도(Sensitivity / Recall)를 반올림하여 소수점 둘째자리까지 구하시오.",
      dataInfo: "- data/exam11_t3_01.csv (100행 4열: age, bmi, blood_sugar, diabetes)",
      setupPy: SETUP_T3_DIABETES,
      starter: `import pandas as pd
import numpy as np
import statsmodels.api as sm

df = pd.read_csv("data/exam11_t3_01.csv")
`,
      answer: "0.88",
      solution: `import pandas as pd
import numpy as np
import statsmodels.api as sm
from sklearn.metrics import recall_score

df = pd.read_csv("data/exam11_t3_01.csv")
x_train = sm.add_constant(df[['age', 'bmi', 'blood_sugar']])
y_train = df['diabetes']

model_logit = sm.Logit(y_train, x_train).fit()
y_prob = model_logit.predict(x_train)
y_pred = np.where(y_prob >= 0.5, 1, 0)
print('민감도:', round(recall_score(y_train, y_pred), 2))`
    },
    {
      id: "exam-11-t3-04",
      category: "11회 기출",
      type: "3유형",
      num: "3유형 2-1번",
      fileLabel: "data/exam11_t3_02.csv",
      title: "[11회 기출 3유형 2-1] 일표본 t-검정 p-value",
      desc: "웹페이지 지표와 홍보비용 데이터셋이다. 홍보비용(ad_cost)의 평균이 115,000원이라고 할 수 있는지 양측 일표본 t-test를 진행하여 p-value 값을 반올림하여 소수점 둘째자리까지 구하시오.",
      dataInfo: "- data/exam11_t3_02.csv (100행 3열: visit, duration, ad_cost)",
      setupPy: SETUP_T3_AD,
      starter: `import pandas as pd
import numpy as np
from scipy import stats

df = pd.read_csv("data/exam11_t3_02.csv")
`,
      answer: "0.97",
      solution: `import pandas as pd
from scipy import stats

df = pd.read_csv("data/exam11_t3_02.csv")
statistic, pvalue = stats.ttest_1samp(df['ad_cost'], popmean=115000, alternative='two-sided')
print('statistic:', round(statistic, 2), 'p-value:', round(pvalue, 2))`
    },
    {
      id: "exam-11-t3-05",
      category: "11회 기출",
      type: "3유형",
      num: "3유형 2-2번",
      fileLabel: "data/exam11_t3_02.csv",
      title: "[11회 기출 3유형 2-2] 변수 간 최대 상관계수",
      desc: "데이터셋의 변수들 간 상관분석을 진행하고 (자기 자신과의 상관관계 1 제외) 가장 큰 상관계수를 반올림하여 소수점 둘째자리까지 구하시오.",
      dataInfo: "- data/exam11_t3_02.csv (100행 3열: visit, duration, ad_cost)",
      setupPy: SETUP_T3_AD,
      starter: `import pandas as pd
import numpy as np

df = pd.read_csv("data/exam11_t3_02.csv")
`,
      answer: "0.68",
      solution: `import pandas as pd

df = pd.read_csv("data/exam11_t3_02.csv")
corr = df.corr()
print(corr)
# 자기 자신(1.0) 제외 최대값: visit - ad_cost
print(round(corr.loc['visit', 'ad_cost'], 2))`
    },
    {
      id: "exam-11-t3-06",
      category: "11회 기출",
      type: "3유형",
      num: "3유형 2-3번",
      fileLabel: "data/exam11_t3_02.csv",
      title: "[11회 기출 3유형 2-3] 다중선형회귀 - 유의미한 회귀계수",
      desc: "ad_cost를 종속변수로, 나머지 변수(visit, duration)를 독립변수로 하는 다중회귀모형에서 통계적으로 유의미한 회귀계수의 값을 반올림하여 소수점 둘째자리까지 구하시오.",
      dataInfo: "- data/exam11_t3_02.csv (100행 3열: visit, duration, ad_cost)",
      setupPy: SETUP_T3_AD,
      starter: `import pandas as pd
import numpy as np
import statsmodels.api as sm

df = pd.read_csv("data/exam11_t3_02.csv")
`,
      answer: "1967.85",
      solution: `import pandas as pd
import statsmodels.api as sm

df = pd.read_csv("data/exam11_t3_02.csv")
x_train = sm.add_constant(df.drop(['ad_cost'], axis=1))
y_train = df['ad_cost']

model = sm.OLS(y_train, x_train).fit()
print(model.summary())
print('유의미한 회귀계수(visit):', round(model.params['visit'], 2))`
    }
  ];

  window.PROBLEM_SETS.push(...exam11Problems);
})();