window.PROBLEM_SETS = window.PROBLEM_SETS || [];

(function () {
  const TITANIC_URL = "https://raw.githubusercontent.com/mwaskom/seaborn-data/master/titanic.csv";

  const SETUP_T1_02 = `import os, pandas as pd
os.makedirs("data", exist_ok=True)
_data = [
    ["SouthKorea", 800, 150, 200], ["Japan", 900, 100, 220], ["China", 700, 180, 190],
    ["India", 600, 120, 210], ["Thailand", 750, 130, 180], ["Germany", 845, 110, 230],
    ["France", 780, 140, 200], ["Italy", 820, 170, 220], ["Spain", 740, 160, 210],
    ["Belgium", 790, 150, 190], ["USA", 950, 140, 240], ["Canada", 860, 130, 230],
    ["Mexico", 710, 120, 220], ["Brazil", 780, 110, 210], ["Australia", 900, 100, 230]
]
pd.DataFrame(_data, columns=["국가", "관광", "공무", "사업"]).to_csv("data/exam08_t1_02.csv", index=False)
`;

  const SETUP_T3_TITANIC = `import os, pandas as pd
os.makedirs("data", exist_ok=True)
_df = pd.read_csv("_raw_titanic.csv")[['survived', 'pclass', 'age', 'parch', 'sibsp', 'fare']].dropna()
_df.to_csv("data/exam08_t3_01.csv", index=False)
`;

  const SETUP_T3_DIABETES = `import os, pandas as pd
from sklearn.datasets import load_diabetes
os.makedirs("data", exist_ok=True)
_dia = load_diabetes()
_df = pd.DataFrame(_dia.data, columns=_dia.feature_names)
_df['target'] = _dia.target
_df.to_csv("data/exam08_t3_02.csv", index=False)
`;

  const exam08Problems = [
    {
      id: "exam-08-t1-01",
      category: "8회 기출",
      type: "1유형",
      num: "1유형 1번",
      fileLabel: "data/exam08_t1_01.csv",
      title: "[8회 기출 1유형-1] 대륙별 와인 소비량 2위 국가",
      desc: "주어진 데이터 기준으로 와인 소비량이 가장 많은 대륙(Continent) 내에서 와인 소비량이 2번째로 많은 국가(Country)의 와인소비량을 구하시오.",
      dataInfo: "- data/exam08_t1_01.csv (21개국 데이터)<br>- 컬럼: Country, 와인소비량, Continent",
      setupPy: `import os, pandas as pd
os.makedirs("data", exist_ok=True)
_data = [
    ["SouthKorea", 40.2, "Asia"], ["Japan", 50.5, "Asia"], ["China", 25.3, "Asia"],
    ["India", 10.4, "Asia"], ["Thailand", 35.6, "Asia"], ["Germany", 110.7, "Europe"],
    ["France", 90.8, "Europe"], ["Italy", 60.1, "Europe"], ["Spain", 70.4, "Europe"],
    ["Belgium", 85.2, "Europe"], ["USA", 95.7, "NorthAmerica"], ["Canada", 80.5, "NorthAmerica"],
    ["Mexico", 50.3, "NorthAmerica"], ["Brazil", 65.5, "SouthAmerica"],
    ["Argentina", 45.7, "SouthAmerica"], ["Chile", 30.8, "SouthAmerica"],
    ["SouthAfrica", 55.6, "Africa"], ["Nigeria", 20.5, "Africa"],
    ["Egypt", 15.2, "Africa"], ["Australia", 105.8, "Oceania"], ["NewZealand", 90.1, "Oceania"]
]
pd.DataFrame(_data, columns=["Country", "와인소비량", "Continent"]).to_csv("data/exam08_t1_01.csv", index=False)
`,
      starter: `import pandas as pd
import numpy as np

df = pd.read_csv("data/exam08_t1_01.csv")
`,
      answer: "90.8",
      solution: `import pandas as pd
df = pd.read_csv("data/exam08_t1_01.csv")

# 1. 대륙별 와인소비량 합계 확인 -> Europe
print(df.groupby('Continent')['와인소비량'].sum())

# 2. Europe 내림차순 정렬 후 2번째 국가 값 출력
df_eu = df[df['Continent'] == 'Europe'].sort_values('와인소비량', ascending=False)
print(df_eu['와인소비량'].iloc[1])`
    },
    {
      id: "exam-08-t1-02",
      category: "8회 기출",
      type: "1유형",
      num: "1유형 2번",
      fileLabel: "data/exam08_t1_02.csv",
      title: "[8회 기출 1유형-2] 목적별 방문객 비율 및 합계",
      desc: "총 방문객 수 대비 관광 목적의 여행자 비율이 3번째로 높은 국가의 사업 목적 방문자수를 A, 관광 목적의 여행객이 2번째로 많은 국가의 공무 목적 방문자수를 B라고 할 때 A+B 값을 구하시오. (단, 총 방문객수는 각 목적의 방문객 수를 모두 합한 데이터이다)",
      dataInfo: "- data/exam08_t1_02.csv (15개국 데이터)<br>- 컬럼: 국가, 관광, 공무, 사업",
      setupPy: SETUP_T1_02,
      starter: `import pandas as pd

df = pd.read_csv("data/exam08_t1_02.csv")
`,
      answer: "340",
      solution: `import pandas as pd
df = pd.read_csv("data/exam08_t1_02.csv")

df['total'] = df['관광'] + df['공무'] + df['사업']
df['ratio'] = df['관광'] / df['total']

# 비율 3위 국가(USA)의 사업 방문자수 A = 240
A = df.sort_values('ratio', ascending=False).iloc[2]['사업']
# 관광 2위 국가(Japan)의 공무 방문자수 B = 100
B = df.sort_values('관광', ascending=False).iloc[1]['공무']

print(A + B)`
    },
    {
      id: "exam-08-t1-03",
      category: "8회 기출",
      type: "1유형",
      num: "1유형 3번",
      fileLabel: "data/exam08_t1_02.csv",
      title: "[8회 기출 1유형-3] Min-Max 변환 후 표준편차 차이",
      desc: "위 데이터에서 관광 변수와 공무 변수를 각각 Min-max 변환을 진행한 후 공무 변수의 표준편차 - 관광 변수의 표준편차 값을 구하시오. (단, 정답은 반올림하여 소수점 첫째자리까지 구하시오)",
      dataInfo: "- data/exam08_t1_02.csv (15개국 데이터)<br>- 컬럼: 국가, 관광, 공무, 사업",
      setupPy: SETUP_T1_02,
      starter: `import pandas as pd

df = pd.read_csv("data/exam08_t1_02.csv")
`,
      answer: "0.1",
      solution: `import pandas as pd
df = pd.read_csv("data/exam08_t1_02.csv")

df['공무'] = (df['공무'] - df['공무'].min()) / (df['공무'].max() - df['공무'].min())
df['관광'] = (df['관광'] - df['관광'].min()) / (df['관광'].max() - df['관광'].min())

result = df['공무'].std() - df['관광'].std()
print(round(result, 1))`
    },
    {
      id: "exam-08-t2-01",
      category: "8회 기출",
      type: "2유형",
      num: "2유형 1번",
      fileLabel: "data/exam08_subway_train.csv",
      title: "[8회 기출 2유형] 지하철 탑승 인원 수 예측 (MAE)",
      desc: "제공된 학습용 데이터(train)를 활용하여 지하철 탑승인원 수(passenger_count)를 예측하는 회귀 모형을 개발하고, 평가용 데이터(test)에 적용한 예측값을 result.csv('pred' 컬럼)로 저장하시오. (평가지표: MAE, name 변수 삭제 시 감점 주의)",
      dataInfo: "- data/exam08_subway_train.csv (700행 12열), data/exam08_subway_test.csv (300행 11열)<br>- 컬럼: temperature, humidity, precipitation, wind_speed, day_of_week, is_holiday, is_weekend, hour, school_vacation, special_event, name, passenger_count<br>- 실습 완료 후 result.csv 행 개수(300) 또는 '완료'를 입력해 완료 처리하세요.",
      setupPy: `import os
import numpy as np
import pandas as pd

os.makedirs("data", exist_ok=True)
np.random.seed(42)
_n = 1000
_data = {
    'temperature': np.random.uniform(5, 35, _n),
    'humidity': np.random.uniform(20, 90, _n),
    'precipitation': np.random.choice([0, 1], _n, p=[0.7, 0.3]),
    'wind_speed': np.random.uniform(0, 10, _n),
    'day_of_week': np.random.choice(range(7), _n),
    'is_holiday': np.random.choice([0, 1], _n, p=[0.8, 0.2]),
    'is_weekend': np.random.choice([0, 1], _n, p=[0.7, 0.3]),
    'hour': np.random.choice(range(24), _n),
    'school_vacation': np.random.choice([0, 1], _n, p=[0.8, 0.2]),
    'special_event': np.random.choice([0, 1], _n, p=[0.95, 0.05]),
}
_data['passenger_count'] = np.round(
    300 + 5 * _data['temperature'] - 2 * _data['humidity']
    + 50 * _data['precipitation'] - 10 * _data['wind_speed']
    - 20 * _data['is_holiday'] - 15 * _data['is_weekend']
    + 3 * _data['hour'] - 50 * _data['school_vacation']
    + 80 * _data['special_event'] + np.random.normal(0, 30, _n)
).astype(int)

_df = pd.DataFrame(_data)
_df['temperature'] = np.round(_df['temperature'], 1)
_df['humidity'] = np.round(_df['humidity'], 1)
_df['wind_speed'] = np.round(_df['wind_speed'], 1)
_stations = [
    '시청', '을지로입구', '을지로3가', '을지로4가', '동대문역사문화공원',
    '신당', '상왕십리', '왕십리', '한양대', '뚝섬',
    '성수', '건대입구', '구의', '강변', '잠실나루', '잠실', '잠실새내',
    '종합운동장', '삼성', '선릉', '역삼', '강남',
    '교대', '서초', '방배', '사당', '낙성대', '서울대입구', '봉천', '신림',
    '신대방', '구로디지털단지', '대림', '신도림',
    '문래', '영등포구청', '당산', '합정', '홍대입구', '신촌', '이대',
    '아현', '충정로'
]
_df['name'] = [_stations[i % len(_stations)] for i in range(_n)]
_df.iloc[:700].to_csv("data/exam08_subway_train.csv", index=False)
_df.iloc[700:].drop(['passenger_count'], axis=1).to_csv("data/exam08_subway_test.csv", index=False)
`,
      starter: `import pandas as pd

train = pd.read_csv("data/exam08_subway_train.csv")
test = pd.read_csv("data/exam08_subway_test.csv")
`,
      answer: "300",
      answers: ["300", "완료"],
      solution: `import pandas as pd
import numpy as np
from sklearn.model_selection import cross_val_score
from sklearn.ensemble import RandomForestRegressor

train = pd.read_csv("data/exam08_subway_train.csv")
test = pd.read_csv("data/exam08_subway_test.csv")

# 1. 이상치 처리 (음수 -> 0)
train['passenger_count'] = np.where(train['passenger_count'] < 0, 0, train['passenger_count'])

# 2. 범주형 컬럼 지정 및 원핫인코딩 (name 포함)
cat_cols = ['precipitation', 'day_of_week', 'is_holiday', 'is_weekend',
            'school_vacation', 'special_event', 'name']
train[cat_cols] = train[cat_cols].astype('category')
test[cat_cols] = test[cat_cols].astype('category')

x_train = pd.get_dummies(train.drop('passenger_count', axis=1), dtype=int)
y_train = train['passenger_count']
x_test = pd.get_dummies(test, dtype=int).reindex(columns=x_train.columns, fill_value=0)

# 3. 교차검증 (MAE) 및 학습
model = RandomForestRegressor(random_state=26)
mae = -cross_val_score(model, x_train, y_train, cv=5, scoring='neg_mean_absolute_error')
print('CV MAE:', mae.mean())

model.fit(x_train, y_train)
y_result = model.predict(x_test)
pd.DataFrame({'pred': y_result}).to_csv("result.csv", index=False)

df2 = pd.read_csv("result.csv")
print('행 개수:', len(df2))
print(df2.head())`
    },
    {
      id: "exam-08-t3-01",
      category: "8회 기출",
      type: "3유형",
      num: "3유형 1-1번",
      fileLabel: "data/exam08_t3_01.csv",
      title: "[8회 기출 3유형 1-1] 로지스틱 회귀 - 유의하지 않은 변수 수",
      desc: "survived를 종속변수(Y), 'pclass', 'age', 'parch', 'sibsp', 'fare'를 독립변수(X)로 하여 전체 데이터로 로지스틱 회귀분석을 진행한 후, 유의하지 않은 변수(p-value >= 0.05)의 수를 구하시오.",
      dataInfo: "- data/exam08_t3_01.csv (타이타닉 결측치 제거 714행)<br>- 컬럼: survived, pclass, age, parch, sibsp, fare",
      files: { "_raw_titanic.csv": { url: TITANIC_URL } },
      setupPy: SETUP_T3_TITANIC,
      starter: `import pandas as pd
import numpy as np
import statsmodels.api as sm

df = pd.read_csv("data/exam08_t3_01.csv")
`,
      answer: "1",
      solution: `import pandas as pd
import statsmodels.api as sm

df = pd.read_csv("data/exam08_t3_01.csv")
x_train = sm.add_constant(df[['pclass', 'age', 'parch', 'sibsp', 'fare']])
y_train = df['survived']

model_logit = sm.Logit(y_train, x_train).fit()
print(model_logit.summary())
# fare의 p-value가 0.194 (>= 0.05)이므로 유의하지 않은 변수 수 = 1`
    },
    {
      id: "exam-08-t3-02",
      category: "8회 기출",
      type: "3유형",
      num: "3유형 1-2번",
      fileLabel: "data/exam08_t3_01.csv",
      title: "[8회 기출 3유형 1-2] 로지스틱 회귀 - 유의한 변수 회귀계수 합계",
      desc: "1-1번 문제에서 유의한 변수('pclass', 'age', 'parch', 'sibsp')만 사용하여 로지스틱 회귀분석을 진행했을 때, 절편(const)을 포함한 회귀계수의 합계를 반올림하여 소수점 둘째자리까지 구하시오.",
      dataInfo: "- data/exam08_t3_01.csv (타이타닉 결측치 제거 714행)<br>- 컬럼: survived, pclass, age, parch, sibsp, fare",
      files: { "_raw_titanic.csv": { url: TITANIC_URL } },
      setupPy: SETUP_T3_TITANIC,
      starter: `import pandas as pd
import numpy as np
import statsmodels.api as sm

df = pd.read_csv("data/exam08_t3_01.csv")
`,
      answer: "2.45",
      solution: `import pandas as pd
import statsmodels.api as sm

df = pd.read_csv("data/exam08_t3_01.csv")
x_train = sm.add_constant(df[['pclass', 'age', 'parch', 'sibsp']])
y_train = df['survived']

model_logit = sm.Logit(y_train, x_train).fit()
print(model_logit.params)
print(round(sum(model_logit.params), 2))`
    },
    {
      id: "exam-08-t3-03",
      category: "8회 기출",
      type: "3유형",
      num: "3유형 1-3번",
      fileLabel: "data/exam08_t3_01.csv",
      title: "[8회 기출 3유형 1-3] 로지스틱 회귀 - age 5단위 증가 오즈비",
      desc: "1-2번에서 구한 모델에서 age 변수가 5단위 증가하면 생존 오즈비(Odds ratio)는 몇 배로 변화하는지 반올림하여 소수점 둘째자리까지 구하시오.",
      dataInfo: "- data/exam08_t3_01.csv (타이타닉 결측치 제거 714행)<br>- 컬럼: survived, pclass, age, parch, sibsp, fare",
      files: { "_raw_titanic.csv": { url: TITANIC_URL } },
      setupPy: SETUP_T3_TITANIC,
      starter: `import pandas as pd
import numpy as np
import statsmodels.api as sm

df = pd.read_csv("data/exam08_t3_01.csv")
`,
      answer: "0.8",
      answers: ["0.8", "0.80"],
      solution: `import pandas as pd
import numpy as np
import statsmodels.api as sm

df = pd.read_csv("data/exam08_t3_01.csv")
x_train = sm.add_constant(df[['pclass', 'age', 'parch', 'sibsp']])
y_train = df['survived']

model_logit = sm.Logit(y_train, x_train).fit()
result = np.exp(5 * model_logit.params['age'])
print(round(result, 2))`
    },
    {
      id: "exam-08-t3-04",
      category: "8회 기출",
      type: "3유형",
      num: "3유형 2-1번",
      fileLabel: "data/exam08_t3_02.csv",
      title: "[8회 기출 3유형 2-1] 다중선형회귀 - 최소 p-value 회귀계수",
      desc: "당뇨병 데이터셋에서 target을 종속변수(Y), s1~s5를 독립변수(X)로 다중선형회귀 모델링을 수행한 후, p-value가 가장 작은 변수의 회귀계수 값을 반올림하여 소수점 둘째자리까지 구하시오.",
      dataInfo: "- data/exam08_t3_02.csv (442행 11열: age, sex, bmi, bp, s1~s6, target)",
      setupPy: SETUP_T3_DIABETES,
      starter: `import pandas as pd
import numpy as np
import statsmodels.api as sm

df = pd.read_csv("data/exam08_t3_02.csv")
`,
      answer: "1163.74",
      solution: `import pandas as pd
import statsmodels.api as sm

df = pd.read_csv("data/exam08_t3_02.csv")
x = sm.add_constant(df[['s1', 's2', 's3', 's4', 's5']])
y = df['target']

model = sm.OLS(y, x).fit()
print(model.summary())
# p-value가 가장 작은 변수는 s5
print(round(model.params['s5'], 2))`
    },
    {
      id: "exam-08-t3-05",
      category: "8회 기출",
      type: "3유형",
      num: "3유형 2-2번",
      fileLabel: "data/exam08_t3_02.csv",
      title: "[8회 기출 3유형 2-2] 다중선형회귀 - 결정계수(Rsq)",
      desc: "2-1번에서 구한 다중선형회귀 모델의 결정계수(Rsq) 값을 반올림하여 소수점 둘째자리까지 구하시오.",
      dataInfo: "- data/exam08_t3_02.csv (442행 11열: age, sex, bmi, bp, s1~s6, target)",
      setupPy: SETUP_T3_DIABETES,
      starter: `import pandas as pd
import numpy as np
import statsmodels.api as sm

df = pd.read_csv("data/exam08_t3_02.csv")
`,
      answer: "0.36",
      solution: `import pandas as pd
import statsmodels.api as sm

df = pd.read_csv("data/exam08_t3_02.csv")
x = sm.add_constant(df[['s1', 's2', 's3', 's4', 's5']])
y = df['target']

model = sm.OLS(y, x).fit()
print(round(model.rsquared, 2))`
    },
    {
      id: "exam-08-t3-06",
      category: "8회 기출",
      type: "3유형",
      num: "3유형 2-3번",
      fileLabel: "data/exam08_t3_02.csv",
      title: "[8회 기출 3유형 2-3] 다중선형회귀 - 새로운 값 예측",
      desc: "2-1번에서 구한 모델에 s1=1, s2=2, s3=3, s4=4, s5=5 값을 대입하면 Y값은 얼마로 예측되겠는가? (반올림하여 소수점 둘째자리까지 구하시오)",
      dataInfo: "- data/exam08_t3_02.csv (442행 11열: age, sex, bmi, bp, s1~s6, target)",
      setupPy: SETUP_T3_DIABETES,
      starter: `import pandas as pd
import numpy as np
import statsmodels.api as sm

df = pd.read_csv("data/exam08_t3_02.csv")
`,
      answer: "6693.57",
      solution: `import pandas as pd
import statsmodels.api as sm

df = pd.read_csv("data/exam08_t3_02.csv")
x = sm.add_constant(df[['s1', 's2', 's3', 's4', 's5']])
y = df['target']

model = sm.OLS(y, x).fit()
new_data = pd.DataFrame({'const': [1], 's1': [1], 's2': [2], 's3': [3], 's4': [4], 's5': [5]})
pred = model.predict(new_data)
print(round(pred.iloc[0], 2))`
    }
  ];

  window.PROBLEM_SETS.push(...exam08Problems);
})();