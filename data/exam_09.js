window.PROBLEM_SETS = window.PROBLEM_SETS || [];

(function () {
  const SETUP_T3_CANCER = `import os, pandas as pd
from sklearn.datasets import load_breast_cancer
os.makedirs("data", exist_ok=True)
_data = load_breast_cancer()
_cols = [f'x{i}' for i in range(1, 11)]
_df_x = pd.DataFrame(_data.data[:, :10], columns=_cols)
_df_x['x2'] = _df_x['x2'].apply(lambda x: 1 if x > 20 else 0)
_df_y = pd.DataFrame(_data.target, columns=['churn'])
pd.concat([_df_x, _df_y], axis=1).to_csv("data/exam09_t3_01.csv", index=False)
`;

  const SETUP_T3_DIABETES = `import os, pandas as pd
from sklearn.datasets import load_diabetes
os.makedirs("data", exist_ok=True)
_dia = load_diabetes()
_dfx = pd.DataFrame(_dia.data, columns=_dia.feature_names)
_x = _dfx[['s1', 's2', 's3', 's4', 's5', 's6']]
_y = pd.DataFrame(_dia.target, columns=['target'])
_df = pd.concat([_x, _y], axis=1)
_df.insert(0, 'ID', range(1, len(_df) + 1))
_df.to_csv("data/exam09_t3_02.csv", index=False)
`;

  const exam09Problems = [
    {
      id: "exam-09-t1-01",
      category: "9회 기출",
      type: "1유형",
      num: "1유형 1번",
      fileLabel: "data/exam09_t1_01.csv",
      title: "[9회 기출 1유형-1] 성별간 총 대출액 차이가 큰 지역",
      desc: "지역코드별 성별에 따른 총 대출액을 구하고, 성별간 총 대출액 차이가 큰 지역의 지역코드 값을 구하시오. (단, 총 대출액은 대출A와 대출B를 더한 값이다)",
      dataInfo: "- data/exam09_t1_01.csv (20행 4열)<br>- 컬럼: 지역코드(지역1~5), 성별(1, 2), 대출A, 대출B",
      setupPy: `import os, pandas as pd
os.makedirs("data", exist_ok=True)
_loan = {
    '지역1': {'대출A': [1000, 2000, 2500, 3000], '대출B': [3000, 1500, 1500, 2000]},
    '지역2': {'대출A': [4000, 120, 250, 350],   '대출B': [3500, 350, 290, 1000]},
    '지역3': {'대출A': [5000, 6000, 5500, 5800], '대출B': [4000, 4500, 4200, 4300]},
    '지역4': {'대출A': [7000, 7200, 7100, 7300], '대출B': [6500, 6700, 6600, 6800]},
    '지역5': {'대출A': [8000, 8200, 8100, 8300], '대출B': [7500, 7700, 7600, 7800]},
}
_rows = []
for _r in ['지역1', '지역2', '지역3', '지역4', '지역5']:
    for _i, _g in enumerate([1, 1, 2, 2]):
        _rows.append({'지역코드': _r, '성별': _g, '대출A': _loan[_r]['대출A'][_i], '대출B': _loan[_r]['대출B'][_i]})
pd.DataFrame(_rows).to_csv("data/exam09_t1_01.csv", index=False)
`,
      starter: `import pandas as pd
import numpy as np

df = pd.read_csv("data/exam09_t1_01.csv")
`,
      answer: "지역2",
      solution: `import pandas as pd
df = pd.read_csv("data/exam09_t1_01.csv")

df['총대출액'] = df['대출A'] + df['대출B']
pivot1 = pd.pivot_table(df, index='지역코드', columns='성별', values='총대출액', aggfunc='sum')
pivot1['차이'] = abs(pivot1[1] - pivot1[2])
print(pivot1['차이'].idxmax())`
    },
    {
      id: "exam-09-t1-02",
      category: "9회 기출",
      type: "1유형",
      num: "1유형 2번",
      fileLabel: "data/exam09_t1_02.csv",
      title: "[9회 기출 1유형-2] 최대 검거율 범죄유형 연도·검거수 합계",
      desc: "연도별 각 범죄의 발생 수 및 검거 수에 대한 자료이다. 각 연도별 최대 검거율(검거율 = 검거수/발생수)을 가진 범죄유형을 찾아 연도 및 해당 범죄유형의 검거수를 모두 더하시오.",
      dataInfo: "- data/exam09_t1_02.csv (6행 5열)<br>- 컬럼: 연도(2022~2024), 구분(검거수, 발생수), 범죄1, 범죄2, 범죄3",
      setupPy: `import os, pandas as pd
os.makedirs("data", exist_ok=True)
pd.DataFrame({
    "연도": [2022, 2022, 2023, 2023, 2024, 2024],
    "구분": ["검거수", "발생수", "검거수", "발생수", "검거수", "발생수"],
    "범죄1": [95, 97, 48, 43, 18, 35],
    "범죄2": [11, 12, 20, 7, 4, 82],
    "범죄3": [55, 64, 17, 83, 19, 42]
}).to_csv("data/exam09_t1_02.csv", index=False)
`,
      starter: `import pandas as pd
import numpy as np

df = pd.read_csv("data/exam09_t1_02.csv")
`,
      answer: "6202",
      solution: `import pandas as pd
df = pd.read_csv("data/exam09_t1_02.csv")

df1 = df[df['구분'] == '검거수']
df2 = df[df['구분'] == '발생수']
merged_df = pd.merge(df1, df2, on='연도')

for i in range(1, 4):
    merged_df[f'범죄{i}_검거율'] = merged_df[f'범죄{i}_x'] / merged_df[f'범죄{i}_y']

merged_df['최대검거율유형'] = merged_df[[f'범죄{i}_검거율' for i in range(1, 4)]].idxmax(axis=1).str.split('_').str.get(0)
merged_df['최종검거수'] = merged_df.apply(lambda x: x[f"{x['최대검거율유형']}_x"], axis=1)

a = merged_df['연도'].sum()
b = merged_df['최종검거수'].sum()
print(a + b)`
    },
    {
      id: "exam-09-t1-03",
      category: "9회 기출",
      type: "1유형",
      num: "1유형 3번",
      fileLabel: "data/exam09_t1_03.csv",
      title: "[9회 기출 1유형-3] HR 데이터 결측치 대체 및 비율 순위",
      desc: "고객만족도 변수의 결측치는 모든 직원의 평균값으로, 근속연수 결측치는 같은 부서에서 평가등급이 동일한 직원의 평균값으로 대체한 뒤(대체 시 소수점은 모두 버림), 연봉/근속연수 값이 두번째로 높은 사람의 근속연수를 A, 연봉/고객만족도 값이 첫번째로 높은 사람의 근속연수를 B라고 할 때 A+B 값을 구하시오.",
      dataInfo: "- data/exam09_t1_03.csv (100행 6열)<br>- 컬럼: 부서, 평가등급, 근속연수(결측 포함), 연봉, 교육참가횟수, 고객만족도(결측 포함)",
      setupPy: `import os, random, numpy as np, pandas as pd
os.makedirs("data", exist_ok=True)
random.seed(100)
np.random.seed(100)
_depts = ['Sales', 'Marketing', 'IT', 'Finance', 'HR']
_grades = ['A', 'B', 'C']
_n = 100
pd.DataFrame({
    '부서': np.random.choice(_depts, _n),
    '평가등급': np.random.choice(_grades, _n),
    '근속연수': np.random.choice(list(range(1, 21)) + [np.nan]*5, _n),
    '연봉': np.random.randint(3000, 9000, _n),
    '교육참가횟수': np.random.randint(1, 6, _n),
    '고객만족도': np.random.choice(list(range(1, 6)) + [np.nan]*3, _n)
}).to_csv("data/exam09_t1_03.csv", index=False)
`,
      starter: `import pandas as pd
import numpy as np

df = pd.read_csv("data/exam09_t1_03.csv")
`,
      answer: "5",
      solution: `import pandas as pd
df = pd.read_csv("data/exam09_t1_03.csv")

df2 = df.copy()
df2['고객만족도'] = df2['고객만족도'].fillna(int(df2['고객만족도'].mean()))
df2['근속연수'] = df2['근속연수'].fillna(df.groupby(['부서', '평가등급'])['근속연수'].transform('mean')).astype(int)

df2['A_ratio'] = df2['연봉'] / df2['근속연수']
df2['B_ratio'] = df2['연봉'] / df2['고객만족도']

A = df2.sort_values(by='A_ratio', ascending=False).iloc[1]['근속연수']
B = df2.sort_values(by='B_ratio', ascending=False).iloc[0]['근속연수']
print(int(A + B))`
    },
    {
      id: "exam-09-t2-01",
      category: "9회 기출",
      type: "2유형",
      num: "2유형 1번",
      fileLabel: "data/exam09_crop_train.csv",
      title: "[9회 기출 2유형] 농작물 상태 분류 (macro F1)",
      desc: "제공된 학습용 데이터(train)를 활용하여 농작물의 상태(Condition: 0=정상, 1=불량, 2=폐기)를 예측하는 분류 모형을 개발하고, 평가용 데이터(test)에 적용한 예측값을 result.csv('pred' 컬럼)로 저장하시오. (평가지표: macro F1 score)",
      dataInfo: "- data/exam09_crop_train.csv (700행 9열), data/exam09_crop_test.csv (300행 8열)<br>- 컬럼: Month, Region, Fertilizer, Soil_Moisture, Temperature, Rainfall, Humidity, pH_Level, Condition<br>- 실습 완료 후 result.csv 행 개수(300) 또는 '완료'를 입력해 완료 처리하세요.",
      setupPy: `import os, numpy as np, pandas as pd
os.makedirs("data", exist_ok=True)
np.random.seed(42)
_n = 1000
_data = pd.DataFrame({
    "Month": np.random.randint(1, 13, size=_n),
    "Region": np.random.choice(["Region_1", "Region_2", "Region_3", "Region_4"], size=_n),
    "Fertilizer": np.random.choice(["A", "B", "C"], size=_n),
    "Soil_Moisture": np.random.uniform(10, 100, size=_n),
    "Temperature": np.random.uniform(15, 35, size=_n),
    "Rainfall": np.random.uniform(0, 200, size=_n),
    "Humidity": np.random.uniform(20, 100, size=_n),
    "pH_Level": np.random.uniform(4.0, 9.0, size=_n),
    "Condition": np.random.choice([0, 1, 2], size=_n, p=[0.7, 0.2, 0.1])
})
_shuffled = _data.sample(frac=1, random_state=42)
_shuffled.iloc[:700].to_csv("data/exam09_crop_train.csv", index=False)
_shuffled.iloc[700:].drop(['Condition'], axis=1).to_csv("data/exam09_crop_test.csv", index=False)
`,
      starter: `import pandas as pd

train = pd.read_csv("data/exam09_crop_train.csv")
test = pd.read_csv("data/exam09_crop_test.csv")
`,
      answer: "300",
      answers: ["300", "완료"],
      solution: `import pandas as pd
from sklearn.model_selection import cross_val_score
from sklearn.ensemble import RandomForestClassifier

train = pd.read_csv("data/exam09_crop_train.csv")
test = pd.read_csv("data/exam09_crop_test.csv")

x_train = pd.get_dummies(train.drop('Condition', axis=1), dtype=int)
y_train = train['Condition']
x_test = pd.get_dummies(test, dtype=int).reindex(columns=x_train.columns, fill_value=0)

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
      id: "exam-09-t3-01",
      category: "9회 기출",
      type: "3유형",
      num: "3유형 1-1번",
      fileLabel: "data/exam09_t3_01.csv",
      title: "[9회 기출 3유형 1-1] 로지스틱 회귀 - x1의 p-value",
      desc: "churn(1=이탈, 0=유지)을 종속변수로, x1~x10을 독립변수로 하여 로지스틱 회귀분석을 진행한 후 설명변수 x1의 p-value를 구하시오. (반올림하여 소수점 셋째자리까지 확인)",
      dataInfo: "- data/exam09_t3_01.csv (569행 11열: x1~x10, churn)",
      setupPy: SETUP_T3_CANCER,
      starter: `import pandas as pd
import numpy as np
import statsmodels.api as sm

df = pd.read_csv("data/exam09_t3_01.csv")
`,
      answer: "0.453",
      answers: ["0.453", "0.45"],
      solution: `import pandas as pd
import statsmodels.api as sm

df = pd.read_csv("data/exam09_t3_01.csv")
x_train = sm.add_constant(df.drop('churn', axis=1))
y_train = df['churn']

model_logit = sm.Logit(y_train, x_train).fit()
print(model_logit.summary())
print('x1 p-value:', round(model_logit.pvalues['x1'], 3))`
    },
    {
      id: "exam-09-t3-02",
      category: "9회 기출",
      type: "3유형",
      num: "3유형 1-2번",
      fileLabel: "data/exam09_t3_01.csv",
      title: "[9회 기출 3유형 1-2] 로지스틱 회귀 - 서비스(x2) 오즈비",
      desc: "서비스를 받지 않은 고객(x2=0) 대비 서비스를 받은 고객(x2=1)이 이탈할 확률에 대한 오즈비를 반올림하여 소수점 둘째자리까지 구하시오.",
      dataInfo: "- data/exam09_t3_01.csv (569행 11열: x1~x10, churn)",
      setupPy: SETUP_T3_CANCER,
      starter: `import pandas as pd
import numpy as np
import statsmodels.api as sm

df = pd.read_csv("data/exam09_t3_01.csv")
`,
      answer: "0.06",
      answers: ["0.06", "0.064"],
      solution: `import pandas as pd
import numpy as np
import statsmodels.api as sm

df = pd.read_csv("data/exam09_t3_01.csv")
x_train = sm.add_constant(df.drop('churn', axis=1))
y_train = df['churn']

model_logit = sm.Logit(y_train, x_train).fit()
result2 = np.exp(model_logit.params['x2'])
print(round(result2, 2))`
    },
    {
      id: "exam-09-t3-03",
      category: "9회 기출",
      type: "3유형",
      num: "3유형 1-3번",
      fileLabel: "data/exam09_t3_01.csv",
      title: "[9회 기출 3유형 1-3] 로지스틱 회귀 - 이탈 확률 0.3 이상 고객 수",
      desc: "1-1번에서 만든 모델로 예측 시 이탈할 확률이 0.3 이상인 고객들의 수를 구하시오.",
      dataInfo: "- data/exam09_t3_01.csv (569행 11열: x1~x10, churn)",
      setupPy: SETUP_T3_CANCER,
      starter: `import pandas as pd
import numpy as np
import statsmodels.api as sm

df = pd.read_csv("data/exam09_t3_01.csv")
`,
      answer: "382",
      solution: `import pandas as pd
import numpy as np
import statsmodels.api as sm

df = pd.read_csv("data/exam09_t3_01.csv")
x_train = sm.add_constant(df.drop('churn', axis=1))
y_train = df['churn']

model_logit = sm.Logit(y_train, x_train).fit()
y_pred = model_logit.predict(x_train)
print(int((y_pred >= 0.3).sum()))`
    },
    {
      id: "exam-09-t3-04",
      category: "9회 기출",
      type: "3유형",
      num: "3유형 2-1번",
      fileLabel: "data/exam09_t3_02.csv",
      title: "[9회 기출 3유형 2-1] 다중선형회귀 - 유의하지 않은 변수 수",
      desc: "ID < 340을 학습데이터, ID >= 340을 평가데이터로 분리한 뒤, 학습데이터의 s1~s6 변수를 설명변수로 사용하여 다중회귀모델을 만들고 유의하지 않은 설명변수(유의수준 5%)의 수를 구하시오.",
      dataInfo: "- data/exam09_t3_02.csv (442행 8열: ID, s1~s6, target)",
      setupPy: SETUP_T3_DIABETES,
      starter: `import pandas as pd
import numpy as np
import statsmodels.api as sm

df = pd.read_csv("data/exam09_t3_02.csv")
`,
      answer: "4",
      solution: `import pandas as pd
import statsmodels.api as sm

df = pd.read_csv("data/exam09_t3_02.csv")
train = df[df['ID'] < 340]
x_train = sm.add_constant(train.drop(['ID', 'target'], axis=1))
y_train = train['target']

model = sm.OLS(y_train, x_train).fit()
print(model.summary())
# s1~s4의 p-value >= 0.05 -> 4개`
    },
    {
      id: "exam-09-t3-05",
      category: "9회 기출",
      type: "3유형",
      num: "3유형 2-2번",
      fileLabel: "data/exam09_t3_02.csv",
      title: "[9회 기출 3유형 2-2] 다중선형회귀 - 예측값·실제값 피어슨 상관계수",
      desc: "학습데이터(ID < 340)의 s5, s6 변수를 활용해 target을 예측하는 다중회귀모델을 만들고, 학습데이터 예측값과 실제값의 피어슨 상관계수를 반올림하여 소수점 둘째자리까지 구하시오.",
      dataInfo: "- data/exam09_t3_02.csv (442행 8열: ID, s1~s6, target)",
      setupPy: SETUP_T3_DIABETES,
      starter: `import pandas as pd
import statsmodels.api as sm
from scipy.stats import pearsonr

df = pd.read_csv("data/exam09_t3_02.csv")
`,
      answer: "0.6",
      answers: ["0.6", "0.60"],
      solution: `import pandas as pd
import statsmodels.api as sm
from scipy.stats import pearsonr

df = pd.read_csv("data/exam09_t3_02.csv")
train = df[df['ID'] < 340]
x_train = sm.add_constant(train[['s5', 's6']])
y_train = train['target']

model = sm.OLS(y_train, x_train).fit()
y_pred = model.predict(x_train)
r, pvalue = pearsonr(y_pred, y_train)
print(round(r, 2))`
    },
    {
      id: "exam-09-t3-06",
      category: "9회 기출",
      type: "3유형",
      num: "3유형 2-3번",
      fileLabel: "data/exam09_t3_02.csv",
      title: "[9회 기출 3유형 2-3] 다중선형회귀 - 평가데이터 RMSE",
      desc: "2-2번에서 만든 모델에 평가데이터(ID >= 340)를 대입하여 RMSE 성능을 반올림하여 소수점 둘째자리까지 구하시오.",
      dataInfo: "- data/exam09_t3_02.csv (442행 8열: ID, s1~s6, target)",
      setupPy: SETUP_T3_DIABETES,
      starter: `import pandas as pd
import statsmodels.api as sm
from sklearn.metrics import mean_squared_error

df = pd.read_csv("data/exam09_t3_02.csv")
`,
      answer: "66.43",
      solution: `import pandas as pd
import statsmodels.api as sm
from sklearn.metrics import mean_squared_error

df = pd.read_csv("data/exam09_t3_02.csv")
train = df[df['ID'] < 340]
test = df[df['ID'] >= 340]

x_train = sm.add_constant(train[['s5', 's6']])
y_train = train['target']
x_test = sm.add_constant(test[['s5', 's6']])
y_test = test['target']

model = sm.OLS(y_train, x_train).fit()
y_pred = model.predict(x_test)
rmse = mean_squared_error(y_test, y_pred) ** 0.5
print(round(rmse, 2))`
    }
  ];

  window.PROBLEM_SETS.push(...exam09Problems);
})();