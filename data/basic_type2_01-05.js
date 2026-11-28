window.PROBLEM_SETS = window.PROBLEM_SETS || [];

(function () {
  const TIPS_CSV = `"total_bill","tip","sex","smoker","day","time","size"
16.99,1.01,"Female","No","Sun","Dinner",2
10.34,1.66,"Male","No","Sun","Dinner",3
21.01,3.5,"Male","No","Sun","Dinner",3
23.68,3.31,"Male","No","Sun","Dinner",2
24.59,3.61,"Female","No","Sun","Dinner",4
25.29,4.71,"Male","No","Sun","Dinner",4
8.77,2,"Male","No","Sun","Dinner",2
26.88,3.12,"Male","No","Sun","Dinner",4
15.04,1.96,"Male","No","Sun","Dinner",2
14.78,3.23,"Male","No","Sun","Dinner",2
10.27,1.71,"Male","No","Sun","Dinner",2
35.26,5,"Female","No","Sun","Dinner",4
15.42,1.57,"Male","No","Sun","Dinner",2
18.43,3,"Male","No","Sun","Dinner",4
14.83,3.02,"Female","No","Sun","Dinner",2
21.58,3.92,"Male","No","Sun","Dinner",2
10.33,1.67,"Female","No","Sun","Dinner",3
16.29,3.71,"Male","No","Sun","Dinner",3
16.97,3.5,"Female","No","Sun","Dinner",3
20.65,3.35,"Male","No","Sat","Dinner",3
17.92,4.08,"Male","No","Sat","Dinner",2
20.29,2.75,"Female","No","Sat","Dinner",2
15.77,2.23,"Female","No","Sat","Dinner",2
39.42,7.58,"Male","No","Sat","Dinner",4
19.82,3.18,"Male","No","Sat","Dinner",2
17.81,2.34,"Male","No","Sat","Dinner",4
13.37,2,"Male","No","Sat","Dinner",2
12.69,2,"Male","No","Sat","Dinner",2
21.7,4.3,"Male","No","Sat","Dinner",2
19.65,3,"Female","No","Sat","Dinner",2
9.55,1.45,"Male","No","Sat","Dinner",2
18.35,2.5,"Male","No","Sat","Dinner",4
15.06,3,"Female","No","Sat","Dinner",2
20.69,2.45,"Female","No","Sat","Dinner",4
17.78,3.27,"Male","No","Sat","Dinner",2
24.06,3.6,"Male","No","Sat","Dinner",3
16.31,2,"Male","No","Sat","Dinner",3
16.93,3.07,"Female","No","Sat","Dinner",3
18.69,2.31,"Male","No","Sat","Dinner",3
31.27,5,"Male","No","Sat","Dinner",3
16.04,2.24,"Male","No","Sat","Dinner",3
17.46,2.54,"Male","No","Sun","Dinner",2
13.94,3.06,"Male","No","Sun","Dinner",2
9.68,1.32,"Male","No","Sun","Dinner",2
30.4,5.6,"Male","No","Sun","Dinner",4
18.29,3,"Male","No","Sun","Dinner",2
22.23,5,"Male","No","Sun","Dinner",2
32.4,6,"Male","No","Sun","Dinner",4
28.55,2.05,"Male","No","Sun","Dinner",3
18.04,3,"Male","No","Sun","Dinner",2
12.54,2.5,"Male","No","Sun","Dinner",2
10.29,2.6,"Female","No","Sun","Dinner",2
34.81,5.2,"Female","No","Sun","Dinner",4
9.94,1.56,"Male","No","Sun","Dinner",2
25.56,4.34,"Male","No","Sun","Dinner",4
19.49,3.51,"Male","No","Sun","Dinner",2
38.01,3,"Male","Yes","Sat","Dinner",4
26.41,1.5,"Female","No","Sat","Dinner",2
11.24,1.76,"Male","Yes","Sat","Dinner",2
48.27,6.73,"Male","No","Sat","Dinner",4
20.29,3.21,"Male","Yes","Sat","Dinner",2
13.81,2,"Male","Yes","Sat","Dinner",2
11.02,1.98,"Male","Yes","Sat","Dinner",2
18.29,3.76,"Male","Yes","Sat","Dinner",4
17.59,2.64,"Male","No","Sat","Dinner",3
20.08,3.15,"Male","No","Sat","Dinner",3
16.45,2.47,"Female","No","Sat","Dinner",2
3.07,1,"Female","Yes","Sat","Dinner",1
20.23,2.01,"Male","No","Sat","Dinner",2
15.01,2.09,"Male","Yes","Sat","Dinner",2
12.02,1.97,"Male","No","Sat","Dinner",2
17.07,3,"Female","No","Sat","Dinner",3
26.86,3.14,"Female","Yes","Sat","Dinner",2
25.28,5,"Female","Yes","Sat","Dinner",2
14.73,2.2,"Female","No","Sat","Dinner",2
10.51,1.25,"Male","No","Sat","Dinner",2
17.92,3.08,"Male","Yes","Sat","Dinner",2
27.2,4,"Male","No","Thur","Lunch",4
22.76,3,"Male","No","Thur","Lunch",2
17.29,2.71,"Male","No","Thur","Lunch",2
19.44,3,"Male","Yes","Thur","Lunch",2
16.66,3.4,"Male","No","Thur","Lunch",2
10.07,1.83,"Female","No","Thur","Lunch",1
32.68,5,"Male","Yes","Thur","Lunch",2
15.98,2.03,"Male","No","Thur","Lunch",2
34.83,5.17,"Female","No","Thur","Lunch",4
13.03,2,"Male","No","Thur","Lunch",2
18.28,4,"Male","No","Thur","Lunch",2
24.71,5.85,"Male","No","Thur","Lunch",2
21.16,3,"Male","No","Thur","Lunch",2
28.97,3,"Male","Yes","Fri","Dinner",2
22.49,3.5,"Male","No","Fri","Dinner",2
5.75,1,"Female","Yes","Fri","Dinner",2
16.32,4.3,"Female","Yes","Fri","Dinner",2
22.75,3.25,"Female","No","Fri","Dinner",2
40.17,4.73,"Male","Yes","Fri","Dinner",4
27.28,4,"Male","Yes","Fri","Dinner",2
12.03,1.5,"Male","Yes","Fri","Dinner",2
21.01,3,"Male","Yes","Fri","Dinner",2
12.46,1.5,"Male","No","Fri","Dinner",2
11.35,2.5,"Female","Yes","Fri","Dinner",2
15.38,3,"Female","Yes","Fri","Dinner",2
44.3,2.5,"Female","Yes","Sat","Dinner",3
22.42,3.48,"Female","Yes","Sat","Dinner",2
20.92,4.08,"Female","No","Sat","Dinner",2
15.36,1.64,"Male","Yes","Sat","Dinner",2
20.49,4.06,"Male","Yes","Sat","Dinner",2
25.21,4.29,"Male","Yes","Sat","Dinner",2
18.24,3.76,"Male","No","Sat","Dinner",2
14.31,4,"Female","Yes","Sat","Dinner",2
14,3,"Male","No","Sat","Dinner",2
7.25,1,"Female","No","Sat","Dinner",1
38.07,4,"Male","No","Sun","Dinner",3
23.95,2.55,"Male","No","Sun","Dinner",2
25.71,4,"Female","No","Sun","Dinner",3
17.31,3.5,"Female","No","Sun","Dinner",2
29.93,5.07,"Male","No","Sun","Dinner",4
10.65,1.5,"Female","No","Thur","Lunch",2
12.43,1.8,"Female","No","Thur","Lunch",2
24.08,2.92,"Female","No","Thur","Lunch",4
11.69,2.31,"Male","No","Thur","Lunch",2
13.42,1.68,"Female","No","Thur","Lunch",2
14.26,2.5,"Male","No","Thur","Lunch",2
15.95,2,"Male","No","Thur","Lunch",2
12.48,2.52,"Female","No","Thur","Lunch",2
29.8,4.2,"Female","No","Thur","Lunch",6
8.52,1.48,"Male","No","Thur","Lunch",2
14.52,2,"Female","No","Thur","Lunch",2
11.38,2,"Female","No","Thur","Lunch",2
22.82,2.18,"Male","No","Thur","Lunch",3
19.08,1.5,"Male","No","Thur","Lunch",2
20.27,2.83,"Female","No","Thur","Lunch",2
11.17,1.5,"Female","No","Thur","Lunch",2
12.26,2,"Female","No","Thur","Lunch",2
18.26,3.25,"Female","No","Thur","Lunch",2
8.51,1.25,"Female","No","Thur","Lunch",2
10.33,2,"Female","No","Thur","Lunch",2
14.15,2,"Female","No","Thur","Lunch",2
16,2,"Male","Yes","Thur","Lunch",2
13.16,2.75,"Female","No","Thur","Lunch",2
17.47,3.5,"Female","No","Thur","Lunch",2
34.3,6.7,"Male","No","Thur","Lunch",6
41.19,5,"Male","No","Thur","Lunch",5
27.05,5,"Female","No","Thur","Lunch",6
16.43,2.3,"Female","No","Thur","Lunch",2
8.35,1.5,"Female","No","Thur","Lunch",2
18.64,1.36,"Female","No","Thur","Lunch",3
11.87,1.63,"Female","No","Thur","Lunch",2
9.78,1.73,"Male","No","Thur","Lunch",2
7.51,2,"Male","No","Thur","Lunch",2
14.07,2.5,"Male","No","Sun","Dinner",2
13.13,2,"Male","No","Sun","Dinner",2
17.26,2.74,"Male","No","Sun","Dinner",3
24.55,2,"Male","No","Sun","Dinner",4
19.77,2,"Male","No","Sun","Dinner",4
29.85,5.14,"Female","No","Sun","Dinner",5
48.17,5,"Male","No","Sun","Dinner",6
25,3.75,"Female","No","Sun","Dinner",4
13.39,2.61,"Female","No","Sun","Dinner",2
16.49,2,"Male","No","Sun","Dinner",4
21.5,3.5,"Male","No","Sun","Dinner",4
12.66,2.5,"Male","No","Sun","Dinner",2
16.21,2,"Female","No","Sun","Dinner",3
13.81,2,"Male","No","Sun","Dinner",2
17.51,3,"Female","Yes","Sun","Dinner",2
24.52,3.48,"Male","No","Sun","Dinner",3
20.76,2.24,"Male","No","Sun","Dinner",2
31.71,4.5,"Male","No","Sun","Dinner",4
10.59,1.61,"Female","Yes","Sat","Dinner",2
10.63,2,"Female","Yes","Sat","Dinner",2
50.81,10,"Male","Yes","Sat","Dinner",3
15.81,3.16,"Male","Yes","Sat","Dinner",2
7.25,5.15,"Male","Yes","Sun","Dinner",2
31.85,3.18,"Male","Yes","Sun","Dinner",2
16.82,4,"Male","Yes","Sun","Dinner",2
32.9,3.11,"Male","Yes","Sun","Dinner",2
17.89,2,"Male","Yes","Sun","Dinner",2
14.48,2,"Male","Yes","Sun","Dinner",2
9.6,4,"Female","Yes","Sun","Dinner",2
34.63,3.55,"Male","Yes","Sun","Dinner",2
34.65,3.68,"Male","Yes","Sun","Dinner",4
23.33,5.65,"Male","Yes","Sun","Dinner",2
45.35,3.5,"Male","Yes","Sun","Dinner",3
23.17,6.5,"Male","Yes","Sun","Dinner",4
40.55,3,"Male","Yes","Sun","Dinner",2
20.69,5,"Male","No","Sun","Dinner",5
20.9,3.5,"Female","Yes","Sun","Dinner",3
30.46,2,"Male","Yes","Sun","Dinner",5
18.15,3.5,"Female","Yes","Sun","Dinner",3
23.1,4,"Male","Yes","Sun","Dinner",3
15.69,1.5,"Male","Yes","Sun","Dinner",2
19.81,4.19,"Female","Yes","Thur","Lunch",2
28.44,2.56,"Male","Yes","Thur","Lunch",2
15.48,2.02,"Male","Yes","Thur","Lunch",2
16.58,4,"Male","Yes","Thur","Lunch",2
7.56,1.44,"Male","No","Thur","Lunch",2
10.34,2,"Male","Yes","Thur","Lunch",2
43.11,5,"Female","Yes","Thur","Lunch",4
13,2,"Female","Yes","Thur","Lunch",2
13.51,2,"Male","Yes","Thur","Lunch",2
18.71,4,"Male","Yes","Thur","Lunch",3
12.74,2.01,"Female","Yes","Thur","Lunch",2
13,2,"Female","Yes","Thur","Lunch",2
16.4,2.5,"Female","Yes","Thur","Lunch",2
20.53,4,"Male","Yes","Thur","Lunch",4
16.47,3.23,"Female","Yes","Thur","Lunch",3
26.59,3.41,"Male","Yes","Sat","Dinner",3
38.73,3,"Male","Yes","Sat","Dinner",4
24.27,2.03,"Male","Yes","Sat","Dinner",2
12.76,2.23,"Female","Yes","Sat","Dinner",2
30.06,2,"Male","Yes","Sat","Dinner",3
25.89,5.16,"Male","Yes","Sat","Dinner",4
48.33,9,"Male","No","Sat","Dinner",4
13.27,2.5,"Female","Yes","Sat","Dinner",2
28.17,6.5,"Female","Yes","Sat","Dinner",3
12.9,1.1,"Female","Yes","Sat","Dinner",2
28.15,3,"Male","Yes","Sat","Dinner",5
11.59,1.5,"Male","Yes","Sat","Dinner",2
7.74,1.44,"Male","Yes","Sat","Dinner",2
30.14,3.09,"Female","Yes","Sat","Dinner",4
12.16,2.2,"Male","Yes","Fri","Lunch",2
13.42,3.48,"Female","Yes","Fri","Lunch",2
8.58,1.92,"Male","Yes","Fri","Lunch",1
15.98,3,"Female","No","Fri","Lunch",3
13.42,1.58,"Male","Yes","Fri","Lunch",2
16.27,2.5,"Female","Yes","Fri","Lunch",2
10.09,2,"Female","Yes","Fri","Lunch",2
20.45,3,"Male","No","Sat","Dinner",4
13.28,2.72,"Male","No","Sat","Dinner",2
22.12,2.88,"Female","Yes","Sat","Dinner",2
24.01,2,"Male","Yes","Sat","Dinner",4
15.69,3,"Male","Yes","Sat","Dinner",3
11.61,3.39,"Male","No","Sat","Dinner",2
10.77,1.47,"Male","No","Sat","Dinner",2
15.53,3,"Male","Yes","Sat","Dinner",2
10.07,1.25,"Male","No","Sat","Dinner",2
12.6,1,"Male","Yes","Sat","Dinner",2
32.83,1.17,"Male","Yes","Sat","Dinner",2
35.83,4.67,"Female","No","Sat","Dinner",3
29.03,5.92,"Male","No","Sat","Dinner",3
27.18,2,"Female","Yes","Sat","Dinner",2
22.67,2,"Male","Yes","Sat","Dinner",2
17.82,1.75,"Male","No","Sat","Dinner",2
18.78,3,"Female","No","Thur","Dinner",2`;

  const basicType2Problems = [
    {
      id: "basic-t2-01",
      category: "기본 강의",
      type: "2유형",
      num: "01",
      fileLabel: "data/wine_train.csv",
      title: "[작업형 2유형] 와인 종류 분류 (Accuracy)",
      desc: "와인 데이터셋(train, test)을 활용하여 와인의 종류(target: 0, 1, 2)를 분류하는 모델을 개발하고, 예측 결과를 pred 컬럼으로 담은 result.csv 파일로 저장하시오. (평가지표: Accuracy)",
      dataInfo: "- data/wine_train.csv (142행 14열), data/wine_test.csv (36행 13열)<br>- 입력 변수 13개(alcohol, malic_acid 등) + 종속 변수(target: 0, 1, 2)<br>- 실습 완료 후 result.csv 행 개수(36) 또는 '완료'를 입력해 완료 처리하세요.",
      setupPy: `import os
import pandas as pd
from sklearn.datasets import load_wine
from sklearn.model_selection import train_test_split

os.makedirs("data", exist_ok=True)
_wine = load_wine()
_x = pd.DataFrame(_wine.data, columns=_wine.feature_names)
_y = pd.DataFrame(_wine.target)
_x_tr, _x_te, _y_tr, _ = train_test_split(_x, _y, test_size=0.2, stratify=_y, random_state=2023)
_y_tr.columns = ['target']
_train = pd.concat([_x_tr.reset_index(drop=True), _y_tr.reset_index(drop=True)], axis=1)
_test = _x_te.reset_index(drop=True)
_train.to_csv("data/wine_train.csv", index=False)
_test.to_csv("data/wine_test.csv", index=False)
`,
      starter: `import pandas as pd

train = pd.read_csv("data/wine_train.csv")
test = pd.read_csv("data/wine_test.csv")
`,
      answer: "36",
      answers: ["36", "완료"],
      solution: `import pandas as pd
from sklearn.model_selection import cross_val_score
from sklearn.ensemble import RandomForestClassifier

train = pd.read_csv("data/wine_train.csv")
test = pd.read_csv("data/wine_test.csv")

# 1. 독립변수 / 종속변수 분리
x_train = train.drop('target', axis=1)
y_train = train['target']
x_test = test

# 2. 교차검증 (Accuracy)
model = RandomForestClassifier(random_state=26)
score_acc = cross_val_score(model, x_train, y_train, cv=5, scoring='accuracy')
print('CV Accuracy:', score_acc.mean())

# 3. 학습 및 예측값 저장
model.fit(x_train, y_train)
y_result = model.predict(x_test)
pd.DataFrame({'pred': y_result}).to_csv("result.csv", index=False)

df2 = pd.read_csv("result.csv")
print('행 개수:', len(df2))
print(df2.head())`
    },
    {
      id: "basic-t2-02",
      category: "기본 강의",
      type: "2유형",
      num: "02",
      fileLabel: "data/diabetes_train.csv",
      title: "[작업형 2유형] 당뇨병 진행정도 예측 (Rsq)",
      desc: "당뇨병 환자 데이터셋(train, test)을 활용하여 질병 진행정도(target)를 예측하는 회귀 모델을 개발하고, cust_id와 target 컬럼을 가진 result.csv 파일로 저장하시오. (평가지표: Rsq)",
      dataInfo: "- data/diabetes_train.csv (353행 12열), data/diabetes_test.csv (89행 11열)<br>- 주요 컬럼: cust_id, age, sex, bmi, bp, s1~s6, target<br>- 실습 완료 후 result.csv 행 개수(89) 또는 '완료'를 입력해 완료 처리하세요.",
      setupPy: `import os
import pandas as pd
from sklearn.datasets import load_diabetes
from sklearn.model_selection import train_test_split

os.makedirs("data", exist_ok=True)
_dia = load_diabetes()
_x = pd.DataFrame(_dia.data, columns=_dia.feature_names)
_y = pd.DataFrame(_dia.target)
_x_tr, _x_te, _y_tr, _ = train_test_split(_x, _y, test_size=0.2, random_state=2023)
_test = _x_te.reset_index().rename(columns={'index': 'cust_id'})
_x_tr = _x_tr.reset_index().rename(columns={'index': 'cust_id'})
_y_tr = _y_tr.reset_index()
_y_tr.columns = ['cust_id', 'target']
_train = pd.merge(_x_tr, _y_tr, on='cust_id')
_train.to_csv("data/diabetes_train.csv", index=False)
_test.to_csv("data/diabetes_test.csv", index=False)
`,
      starter: `import pandas as pd

train = pd.read_csv("data/diabetes_train.csv")
test = pd.read_csv("data/diabetes_test.csv")
`,
      answer: "89",
      answers: ["89", "완료"],
      solution: `import pandas as pd
from sklearn.model_selection import cross_val_score
from sklearn.ensemble import RandomForestRegressor

train = pd.read_csv("data/diabetes_train.csv")
test = pd.read_csv("data/diabetes_test.csv")

# 1. 불필요한 cust_id 분리 및 제거
cust_id = test['cust_id'].copy()
train = train.drop(columns=['cust_id'])
test = test.drop(columns=['cust_id'])

# 2. 독립변수 / 종속변수 설정
x_train = train.drop('target', axis=1)
y_train = train['target']
x_test = test

# 3. 교차검증 (R2)
model = RandomForestRegressor(random_state=26)
score_r2 = cross_val_score(model, x_train, y_train, cv=5, scoring='r2')
print('CV R2:', score_r2.mean())

# 4. 학습 및 예측값 저장
model.fit(x_train, y_train)
y_result = model.predict(x_test)
result = pd.DataFrame({'cust_id': cust_id, 'target': y_result})
result.to_csv("result.csv", index=False)

df2 = pd.read_csv("result.csv")
print('행 개수:', len(df2))
print(df2.head())`
    },
    {
      id: "basic-t2-03",
      category: "기본 강의",
      type: "2유형",
      num: "03",
      fileLabel: "data/tips_train.csv",
      title: "[작업형 2유형] 레스토랑 팁(tip) 예측 (MSE)",
      desc: "레스토랑 방문객 식사 데이터(train, test)를 활용하여 팁의 양(target)을 예측하는 모형을 개발하고, cust_id와 target 컬럼을 가진 result.csv 파일로 저장하시오. (평가지표: MSE)",
      dataInfo: "- data/tips_train.csv (195행 8열), data/tips_test.csv (49행 7열)<br>- 주요 컬럼: cust_id, total_bill, sex, smoker, day, time, size, target<br>- 실습 완료 후 result.csv 행 개수(49) 또는 '완료'를 입력해 완료 처리하세요.",
      files: { "_raw_tips.csv": TIPS_CSV },
      setupPy: `import os
import pandas as pd
from sklearn.model_selection import train_test_split

os.makedirs("data", exist_ok=True)
_df = pd.read_csv("_raw_tips.csv")
_x = _df.drop(['tip'], axis=1)
_y = _df['tip']
_x_tr, _x_te, _y_tr, _ = train_test_split(_x, _y, test_size=0.2, random_state=2023)
_test = _x_te.reset_index().rename(columns={'index': 'cust_id'})
_x_tr = _x_tr.reset_index().rename(columns={'index': 'cust_id'})
_y_tr = _y_tr.reset_index()
_y_tr.columns = ['cust_id', 'target']
_train = pd.merge(_x_tr, _y_tr, on='cust_id')
_train.to_csv("data/tips_train.csv", index=False)
_test.to_csv("data/tips_test.csv", index=False)
`,
      starter: `import pandas as pd

train = pd.read_csv("data/tips_train.csv")
test = pd.read_csv("data/tips_test.csv")
`,
      answer: "49",
      answers: ["49", "완료"],
      solution: `import pandas as pd
from sklearn.model_selection import cross_val_score
from sklearn.ensemble import RandomForestRegressor

train = pd.read_csv("data/tips_train.csv")
test = pd.read_csv("data/tips_test.csv")

# 1. cust_id 분리 및 제거
cust_id = test['cust_id'].copy()
train = train.drop(columns=['cust_id'])
test = test.drop(columns=['cust_id'])

# 2. 독립/종속변수 분리 및 원핫인코딩
x_train = pd.get_dummies(train.drop('target', axis=1))
y_train = train['target']
x_test = pd.get_dummies(test)

# 3. 교차검증 (MSE)
model = RandomForestRegressor(random_state=26)
mse = -cross_val_score(model, x_train, y_train, cv=10, scoring='neg_mean_squared_error')
print('CV MSE:', mse.mean())

# 4. 학습 및 제출 파일 생성
model.fit(x_train, y_train)
y_result = model.predict(x_test)
result = pd.DataFrame({'cust_id': cust_id, 'target': y_result})
result.to_csv("result.csv", index=False)

df2 = pd.read_csv("result.csv")
print('행 개수:', len(df2))
print(df2.head())`
    },
    {
      id: "basic-t2-04",
      category: "기본 강의",
      type: "2유형",
      num: "04",
      fileLabel: "data/iris_train.csv",
      title: "[작업형 2유형] 붓꽃 종 분류 확률 예측 (F1)",
      desc: "붓꽃 데이터셋(train, test)을 활용하여 붓꽃의 종(species: 0=setosa, 1=나머지)을 분류하고, setosa(0)일 확률값을 result.csv('pred' 컬럼)로 저장하시오. (결측치·이상치 포함, 평가지표: F1 score)",
      dataInfo: "- data/iris_train.csv (120행 5열), data/iris_test.csv (30행 4열)<br>- 컬럼: sepal_length(결측치 포함), sepal_width(이상치 포함), petal_length, petal_width, species<br>- 실습 완료 후 result.csv 행 개수(30) 또는 '완료'를 입력해 완료 처리하세요.",
      setupPy: `import os
import numpy as np
import pandas as pd
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split

os.makedirs("data", exist_ok=True)
_iris = load_iris()
_x = pd.DataFrame(_iris.data, columns=['sepal_length', 'sepal_width', 'petal_length', 'petal_width'])
_y = np.where(_iris.target > 0, 1, 0)
_x_tr, _x_te, _y_tr, _ = train_test_split(_x, _y, test_size=0.2, stratify=_y, random_state=2023)
_train = pd.concat([_x_tr, pd.DataFrame(_y_tr, columns=['species'], index=_x_tr.index)], axis=1)
_test = _x_te.copy()
_train.iloc[0, _train.columns.get_loc('sepal_length')] = np.nan
_test.iloc[0, _test.columns.get_loc('sepal_length')] = np.nan
_train.iloc[0, _train.columns.get_loc('sepal_width')] = 150
_train.reset_index(drop=True).to_csv("data/iris_train.csv", index=False)
_test.reset_index(drop=True).to_csv("data/iris_test.csv", index=False)
`,
      starter: `import pandas as pd

train = pd.read_csv("data/iris_train.csv")
test = pd.read_csv("data/iris_test.csv")
`,
      answer: "30",
      answers: ["30", "완료"],
      solution: `import pandas as pd
import numpy as np
from sklearn.model_selection import cross_val_score
from sklearn.ensemble import RandomForestClassifier

train = pd.read_csv("data/iris_train.csv")
test = pd.read_csv("data/iris_test.csv")

# 1. 결측치 대체 (train의 중앙값으로 train, test 모두 대체)
median = train['sepal_length'].median()
train['sepal_length'] = train['sepal_length'].fillna(median)
test['sepal_length'] = test['sepal_length'].fillna(median)

# 2. 이상치 대체 (sepal_width >= 10 이상치를 정상 최댓값으로 대체)
max_sw = train[train['sepal_width'] <= 10]['sepal_width'].max()
train['sepal_width'] = np.where(train['sepal_width'] >= 10, max_sw, train['sepal_width'])

# 3. 독립/종속변수 분리 및 교차검증
x_train = train.drop('species', axis=1)
y_train = train['species']
x_test = test

model = RandomForestClassifier(random_state=26)
f1 = cross_val_score(model, x_train, y_train, cv=10, scoring='f1')
print('CV F1:', f1.mean())

# 4. 학습 및 setosa(0) 확률 예측 저장
model.fit(x_train, y_train)
pred_prob = model.predict_proba(x_test)[:, 0]
pd.DataFrame({'pred': pred_prob}).to_csv("result.csv", index=False)

df2 = pd.read_csv("result.csv")
print('행 개수:', len(df2))
print(df2.head())`
    },
    {
      id: "basic-t2-05",
      category: "기본 강의",
      type: "2유형",
      num: "05",
      fileLabel: "data/titanic_train.csv",
      title: "[작업형 2유형] 타이타닉 생존자 분류 (F1)",
      desc: "타이타닉 승객 데이터(train, test)를 활용하여 생존 여부(survived: 0=No, 1=Yes)를 예측하고, 예측 결과를 result.csv('pred' 컬럼)로 저장하시오. (평가지표: F1 score)",
      dataInfo: "- data/titanic_train.csv (712행 12열), data/titanic_test.csv (179행 11열)<br>- 주요 컬럼: pclass, sex, age(결측), sibsp, parch, fare, embarked(결측), who, adult_male, deck(결측), alone, survived<br>- 실습 완료 후 result.csv 행 개수(179) 또는 '완료'를 입력해 완료 처리하세요.",
      files: { "_raw_titanic.csv": { url: "https://raw.githubusercontent.com/mwaskom/seaborn-data/master/titanic.csv" } },
      setupPy: `import os
import pandas as pd
from sklearn.model_selection import train_test_split

os.makedirs("data", exist_ok=True)
_df = pd.read_csv("_raw_titanic.csv")
_x = _df.drop('survived', axis=1)
_y = _df['survived']
_x_tr, _x_te, _y_tr, _ = train_test_split(_x, _y, test_size=0.2, stratify=_y, random_state=2023)
_test = pd.DataFrame(_x_te).reset_index(drop=True)
_x_tr = pd.DataFrame(_x_tr)
_y_tr = pd.DataFrame(_y_tr)
_y_tr.columns = ['survived']
_train = pd.concat([_x_tr, _y_tr], axis=1)
_train = _train.drop(columns=['class', 'embark_town', 'alive'])
_test = _test.drop(columns=['class', 'embark_town', 'alive'])
_train.to_csv("data/titanic_train.csv", index=False)
_test.to_csv("data/titanic_test.csv", index=False)
`,
      starter: `import pandas as pd

train = pd.read_csv("data/titanic_train.csv")
test = pd.read_csv("data/titanic_test.csv")
`,
      answer: "179",
      answers: ["179", "완료"],
      solution: `import pandas as pd
from sklearn.model_selection import cross_val_score
from sklearn.ensemble import RandomForestClassifier

train = pd.read_csv("data/titanic_train.csv")
test = pd.read_csv("data/titanic_test.csv")

# 1. 결측치 처리 및 deck 컬럼 제거
med_age = train['age'].median()
train['age'] = train['age'].fillna(med_age)
test['age'] = test['age'].fillna(med_age)

mode_em = train['embarked'].mode()[0]
train['embarked'] = train['embarked'].fillna(mode_em)

train = train.drop('deck', axis=1)
test = test.drop('deck', axis=1)

# 2. 독립/종속변수 분리 및 원핫인코딩
x_train = pd.get_dummies(train.drop('survived', axis=1), dtype=int)
y_train = train['survived']
x_test = pd.get_dummies(test, dtype=int).reindex(columns=x_train.columns, fill_value=0)

# 3. 교차검증 및 학습 (F1)
model = RandomForestClassifier(random_state=26)
f1 = cross_val_score(model, x_train, y_train, cv=10, scoring='f1')
print('CV F1:', f1.mean())

model.fit(x_train, y_train)
y_result = model.predict(x_test)
pd.DataFrame({'pred': y_result}).to_csv("result.csv", index=False)

df2 = pd.read_csv("result.csv")
print('행 개수:', len(df2))
print(df2.head())`
    }
  ];

  window.PROBLEM_SETS.push(...basicType2Problems);
})();