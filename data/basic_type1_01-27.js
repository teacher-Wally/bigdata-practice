window.PROBLEM_SETS = window.PROBLEM_SETS || [];

(function () {
  const MTCARS_CSV = `car,mpg,cyl,disp,hp,drat,wt,qsec,vs,am,gear,carb
Mazda RX4,21.0,6,160.0,110,3.90,2.620,16.46,0,1,4,4
Mazda RX4 Wag,21.0,6,160.0,110,3.90,2.875,17.02,0,1,4,4
Datsun 710,22.8,4,108.0,93,3.85,2.320,18.61,1,1,4,1
Hornet 4 Drive,21.4,6,258.0,110,3.08,3.215,19.44,1,0,3,1
Hornet Sportabout,18.7,8,360.0,175,3.15,3.440,17.02,0,0,3,2
Valiant,18.1,6,225.0,105,2.76,3.460,20.22,1,0,3,1
Duster 360,14.3,8,360.0,245,3.21,3.570,15.84,0,0,3,4
Merc 240D,24.4,4,146.7,62,3.69,3.190,20.00,1,0,4,2
Merc 230,22.8,4,140.8,95,3.92,3.150,22.90,1,0,4,2
Merc 280,19.2,6,167.6,123,3.92,3.440,18.30,1,0,4,4
Merc 280C,17.8,6,167.6,123,3.92,3.440,18.90,1,0,4,4
Merc 450SE,16.4,8,275.8,180,3.07,4.070,17.40,0,0,3,3
Merc 450SL,17.3,8,275.8,180,3.07,3.730,17.60,0,0,3,3
Merc 450SLC,15.2,8,275.8,180,3.07,3.780,18.00,0,0,3,3
Cadillac Fleetwood,10.4,8,472.0,205,2.93,5.250,17.98,0,0,3,4
Lincoln Continental,10.4,8,460.0,215,3.00,5.424,17.82,0,0,3,4
Chrysler Imperial,14.7,8,440.0,230,3.23,5.345,17.42,0,0,3,4
Fiat 128,32.4,4,78.7,66,4.08,2.200,19.47,1,1,4,1
Honda Civic,30.4,4,75.7,52,4.93,1.615,18.52,1,1,4,2
Toyota Corolla,33.9,4,71.1,65,4.22,1.835,19.90,1,1,4,1
Toyota Corona,21.5,4,120.1,97,3.70,2.465,20.01,1,0,3,1
Dodge Challenger,15.5,8,318.0,150,2.76,3.520,16.87,0,0,3,2
AMC Javelin,15.2,8,304.0,150,3.15,3.435,17.30,0,0,3,2
Camaro Z28,13.3,8,350.0,245,3.73,3.840,15.41,0,0,3,4
Pontiac Firebird,19.2,8,400.0,175,3.08,3.845,17.05,0,0,3,2
Fiat X1-9,27.3,4,79.0,66,4.08,1.935,18.90,1,1,4,1
Porsche 914-2,26.0,4,120.3,91,4.43,2.140,16.70,0,1,5,2
Lotus Europa,30.4,4,95.1,113,3.77,1.513,16.90,1,1,5,2
Ford Pantera L,15.8,8,351.0,264,4.22,3.170,14.50,0,1,5,4
Ferrari Dino,19.7,6,145.0,175,3.62,2.770,15.50,0,1,5,6
Maserati Bora,15.0,8,301.0,335,3.54,3.570,14.60,0,1,5,8
Volvo 142E,21.4,4,121.0,109,4.11,2.780,18.60,1,1,4,2`;

  const MTCARS_STARTER = `import pandas as pd
import numpy as np
df = pd.read_csv("mtcars.csv")
`;

  const MTCARS_INFO = "- mtcars.csv (32개 자동차 모델 데이터)<br>- 주요 컬럼: car, mpg(연비), cyl(실린더), disp(배기량), hp(마력), drat, wt(무게), qsec, vs, am, gear, carb";

  const SALES_NA_STARTER = `import pandas as pd
import numpy as np

# 데이터 생성(수정금지)
df = pd.DataFrame({
    '날짜': ['20220103','20220105', None,'20230127','20220203', '20220205',
             '20230210','20230223','20230312','20230422','20220505','20230511'],
    '제품': ['A','B', None, 'B', 'A', None,'A', 'B', 'A', 'B', 'A', 'A'],
    '판매수': [3, None, 5, 10, 10, 10, 15, 15, 20, None, 30, 40],
    '개당수익': [300, 400, 500, 600, 400, 500, 500, 600, 600, 700, 600, 600]
})
`;

  const SALES_STARTER = `import pandas as pd
import numpy as np

# 데이터 생성(수정금지)
df = pd.DataFrame({
    '날짜': ['20220103','20220105', '20230105','20230127','20220203', '20220205',
             '20230210','20230223','20230312','20230422','20220505','20230511'],
    '제품': ['A','B', 'A', 'B', 'A', 'B','A', 'B', 'A', 'B', 'A', 'A'],
    '판매수': [3, 5, 5, 10, 10, 10, 15, 15, 20, 25, 30, 40],
    '개당수익': [300, 400, 500, 600, 400, 500, 500, 600, 600, 700, 600, 600]
})
`;

  const TIME_STARTER = `import pandas as pd
import numpy as np

# 시간 데이터 만들기(수정금지)
df = pd.DataFrame({
    '물품': ['A', 'B', 'A', 'B', 'A', 'B', 'A'],
    '판매수': [5, 10, 15, 15, 20, 25, 40],
    '개당수익': [500, 600, 500, 600, 600, 700, 600]
})
time = pd.date_range('2023-09-24 12:25:00', '2023-09-25 14:45:30', periods=7)
df['time'] = time
df = df[['time', '물품', '판매수', '개당수익']]
`;

  const TIME_INDEX_STARTER = `import pandas as pd
import numpy as np

# 시간 데이터 만들기(수정금지)
df = pd.DataFrame({
    '물품': ['A', 'B', 'A', 'B', 'A', 'B', 'A'],
    '판매수': [5, 10, 15, 15, 20, 25, 40],
    '개당수익': [500, 600, 500, 600, 600, 700, 600]
})
df['time'] = pd.date_range('2023-09-24 12:25:00', '2023-09-25 14:45:30', periods=7)
df = df[['time', '물품', '판매수', '개당수익']]
df = df.set_index('time', drop=True)
`;

  const basicType1Problems = [
    {
      id: "basic-t1-01",
      category: "기본 강의",
      type: "1유형",
      num: "01",
      fileLabel: "mtcars.csv",
      title: "[작업형 1유형] mpg 제1사분위수",
      desc: "mpg 변수의 제1사분위수를 구하고 반올림하여 정수값으로 출력하시오.",
      dataInfo: MTCARS_INFO,
      files: { "mtcars.csv": MTCARS_CSV },
      starter: MTCARS_STARTER,
      answer: "15",
      solution: `import pandas as pd
df = pd.read_csv("mtcars.csv")
Q1 = df['mpg'].quantile(0.25)
print(round(Q1))`
    },
    {
      id: "basic-t1-02",
      category: "기본 강의",
      type: "1유형",
      num: "02",
      fileLabel: "mtcars.csv",
      title: "[작업형 1유형] 조건에 맞는 데이터 수",
      desc: "mpg 값이 19 이상 21 이하인 데이터의 수를 구하시오.",
      dataInfo: MTCARS_INFO,
      files: { "mtcars.csv": MTCARS_CSV },
      starter: MTCARS_STARTER,
      answer: "5",
      solution: `import pandas as pd
df = pd.read_csv("mtcars.csv")
cond1 = (df['mpg'] >= 19)
cond2 = (df['mpg'] <= 21)
print(len(df[cond1 & cond2]))`
    },
    {
      id: "basic-t1-03",
      category: "기본 강의",
      type: "1유형",
      num: "03",
      fileLabel: "mtcars.csv",
      title: "[작업형 1유형] hp 변수의 IQR 값",
      desc: "hp 변수의 IQR 값을 구하시오.",
      dataInfo: MTCARS_INFO,
      files: { "mtcars.csv": MTCARS_CSV },
      starter: MTCARS_STARTER,
      answer: "83.5",
      solution: `import pandas as pd
df = pd.read_csv("mtcars.csv")
Q1 = df['hp'].quantile(0.25)
Q3 = df['hp'].quantile(0.75)
IQR = Q3 - Q1
print(IQR)`
    },
    {
      id: "basic-t1-04",
      category: "기본 강의",
      type: "1유형",
      num: "04",
      fileLabel: "mtcars.csv",
      title: "[작업형 1유형] 상위 10개 값 총합(소수점 버림)",
      desc: "wt 변수의 상위 10개 값의 총합을 구하여 소수점을 버리고 정수로 출력하시오.",
      dataInfo: MTCARS_INFO,
      files: { "mtcars.csv": MTCARS_CSV },
      starter: MTCARS_STARTER,
      answer: "42",
      solution: `import pandas as pd
df = pd.read_csv("mtcars.csv")
top10 = df.sort_values('wt', ascending=False)
sum_top10 = sum(top10['wt'].head(10))
print(int(sum_top10))  # 주의: 소수점 반올림이 아니라 버리는 문제`
    },
    {
      id: "basic-t1-05",
      category: "기본 강의",
      type: "1유형",
      num: "05",
      fileLabel: "mtcars.csv",
      title: "[작업형 1유형] cyl가 6인 비율",
      desc: "전체 자동차에서 cyl가 6인 비율이 얼마인지 반올림하여 소수점 첫째자리까지 출력하시오.",
      dataInfo: MTCARS_INFO,
      files: { "mtcars.csv": MTCARS_CSV },
      starter: MTCARS_STARTER,
      answer: "0.2",
      solution: `import pandas as pd
df = pd.read_csv("mtcars.csv")
len_6 = len(df[df['cyl'] == 6])
len_total = len(df)
print(round(len_6 / len_total, 1))`
    },
    {
      id: "basic-t1-06",
      category: "기본 강의",
      type: "1유형",
      num: "06",
      fileLabel: "mtcars.csv",
      title: "[작업형 1유형] 상위 10행 mpg 평균",
      desc: "첫번째 행부터 순서대로 10개 뽑은 후 mpg 열의 평균값을 반올림하여 정수로 출력하시오.",
      dataInfo: MTCARS_INFO,
      files: { "mtcars.csv": MTCARS_CSV },
      starter: MTCARS_STARTER,
      answer: "20",
      solution: `import pandas as pd
df = pd.read_csv("mtcars.csv")
df10 = df[:10]  # df.loc[0:9], df.head(10)
mean10 = df10['mpg'].mean()
print(round(mean10))`
    },
    {
      id: "basic-t1-07",
      category: "기본 강의",
      type: "1유형",
      num: "07",
      fileLabel: "mtcars.csv",
      title: "[작업형 1유형] 50% 행 wt 중앙값",
      desc: "첫번째 행부터 순서대로 50%까지 데이터를 뽑아 wt 변수의 중앙값을 구하시오.",
      dataInfo: MTCARS_INFO,
      files: { "mtcars.csv": MTCARS_CSV },
      starter: MTCARS_STARTER,
      answer: "3.44",
      solution: `import pandas as pd
df = pd.read_csv("mtcars.csv")
p50 = int(len(df) * 0.5)
df50 = df[:p50]
print(df50['wt'].median())  # = quantile(0.50)`
    },
    {
      id: "basic-t1-08",
      category: "기본 강의",
      type: "1유형",
      num: "08",
      fileLabel: "df (인라인 생성)",
      title: "[작업형 1유형] 결측값 개수 확인",
      desc: "결측값이 있는 데이터의 수를 출력하시오. (전체 결측치 셀 개수)",
      dataInfo: "- 날짜, 제품, 판매수, 개당수익 컬럼을 가진 판매 DataFrame",
      starter: SALES_NA_STARTER,
      answer: "5",
      solution: `${SALES_NA_STARTER}
missing = df.isnull().sum()
print(missing.sum())`
    },
    {
      id: "basic-t1-09",
      category: "기본 강의",
      type: "1유형",
      num: "09",
      fileLabel: "df (인라인 생성)",
      title: "[작업형 1유형] 결측치 중앙값 대체 후 평균",
      desc: "'판매수' 컬럼의 결측값을 판매수의 중앙값으로 대체하고 판매수의 평균값을 반올림하여 정수로 출력하시오.",
      dataInfo: "- 날짜, 제품, 판매수, 개당수익 컬럼을 가진 판매 DataFrame",
      starter: SALES_NA_STARTER,
      answer: "15",
      solution: `${SALES_NA_STARTER}
Q2 = df['판매수'].median()
df['판매수'] = df['판매수'].fillna(Q2)
mean = df['판매수'].mean()
print(round(mean))`
    },
    {
      id: "basic-t1-10",
      category: "기본 강의",
      type: "1유형",
      num: "10",
      fileLabel: "df (인라인 생성)",
      title: "[작업형 1유형] 결측치 제거 후 50% Q1",
      desc: "판매수 컬럼에 결측치가 있는 행을 제거하고, 첫번째 행부터 순서대로 50%까지의 데이터를 추출하여 판매수 변수의 Q1(제1사분위수)값을 반올림하여 정수로 출력하시오.",
      dataInfo: "- 날짜, 제품, 판매수, 개당수익 컬럼을 가진 판매 DataFrame",
      starter: SALES_NA_STARTER,
      answer: "5",
      solution: `${SALES_NA_STARTER}
df = df['판매수'].dropna()
per50 = int(len(df) * 0.5)
df = df[:per50]
print(round(df.quantile(0.25)))`
    },
    {
      id: "basic-t1-11",
      category: "기본 강의",
      type: "1유형",
      num: "11",
      fileLabel: "mtcars.csv",
      title: "[작업형 1유형] 그룹별 mpg 평균 차이",
      desc: "cyl가 4인 자동차와 6인 자동차 그룹의 mpg 평균값 차이를 절대값으로 반올림하여 정수로 출력하시오.",
      dataInfo: MTCARS_INFO,
      files: { "mtcars.csv": MTCARS_CSV },
      starter: MTCARS_STARTER,
      answer: "7",
      solution: `import pandas as pd
df = pd.read_csv("mtcars.csv")
cond1 = (df['cyl'] == 4)
cond2 = (df['cyl'] == 6)
cyl4 = df[cond1]['mpg'].mean()
cyl6 = df[cond2]['mpg'].mean()
print(round(abs(cyl4 - cyl6)))`
    },
    {
      id: "basic-t1-12",
      category: "기본 강의",
      type: "1유형",
      num: "12",
      fileLabel: "mtcars.csv",
      title: "[작업형 1유형] Z-score 표준화 및 이상치 수",
      desc: "hp 변수에 대해 데이터표준화(Z-score)를 진행하고 이상치의 수를 구하시오. (단, 이상치는 Z값이 1.5를 초과하거나 -1.5 미만인 값이다)",
      dataInfo: MTCARS_INFO,
      files: { "mtcars.csv": MTCARS_CSV },
      starter: MTCARS_STARTER,
      answer: "2",
      solution: `import pandas as pd
df = pd.read_csv("mtcars.csv")
std = df['hp'].std()
mean_hp = df['hp'].mean()
df['zscore'] = (df['hp'] - mean_hp) / std
cond1 = (df['zscore'] > 1.5)
cond2 = (df['zscore'] < -1.5)
print(len(df[cond1]) + len(df[cond2]))`
    },
    {
      id: "basic-t1-13",
      category: "기본 강의",
      type: "1유형",
      num: "13",
      fileLabel: "mtcars.csv",
      title: "[작업형 1유형] 최소최대 Scaling 후 필터링",
      desc: "mpg 컬럼을 최소최대 Scaling을 진행한 후 0.7보다 큰 값을 가지는 레코드 수를 구하라.",
      dataInfo: MTCARS_INFO,
      files: { "mtcars.csv": MTCARS_CSV },
      starter: MTCARS_STARTER,
      answer: "5",
      solution: `import pandas as pd
df = pd.read_csv("mtcars.csv")
min_mpg = df['mpg'].min()
max_mpg = df['mpg'].max()
df['mpg'] = (df['mpg'] - min_mpg) / (max_mpg - min_mpg)
cond1 = (df['mpg'] > 0.7)
print(len(df[cond1]))`
    },
    {
      id: "basic-t1-14",
      category: "기본 강의",
      type: "1유형",
      num: "14",
      fileLabel: "mtcars.csv",
      title: "[작업형 1유형] 상자그림 기준 이상치 개수",
      desc: "wt컬럼에 대해 상자그림 기준으로 이상치의 개수를 구하시오.",
      dataInfo: MTCARS_INFO,
      files: { "mtcars.csv": MTCARS_CSV },
      starter: MTCARS_STARTER,
      answer: "3",
      solution: `import pandas as pd
df = pd.read_csv("mtcars.csv")
Q1 = df['wt'].quantile(0.25)
Q3 = df['wt'].quantile(0.75)
IQR = Q3 - Q1
upper = Q3 + 1.5 * IQR
lower = Q1 - 1.5 * IQR
cond1 = (df['wt'] > upper)
cond2 = (df['wt'] < lower)
print(len(df[cond1]) + len(df[cond2]))`
    },
    {
      id: "basic-t1-15",
      category: "기본 강의",
      type: "1유형",
      num: "15",
      fileLabel: "df (인라인 생성)",
      title: "[작업형 1유형] 결측치 최소값 대체 전후 평균 차이",
      desc: "판매수 컬럼의 결측치를 최소값으로 대체하고 결측치가 있을 때와 최소값으로 대체했을 때 평균값의 차이를 절대값으로 반올림하여 정수로 출력하시오.",
      dataInfo: "- 날짜, 제품, 판매수, 개당수익 컬럼을 가진 판매 DataFrame",
      starter: SALES_NA_STARTER,
      answer: "2",
      solution: `${SALES_NA_STARTER}
df2 = df.copy()
min_ea = df['판매수'].min()
df2['판매수'] = df2['판매수'].fillna(min_ea)
with_m = df['판매수'].mean()
without_m = df2['판매수'].mean()
print(round(abs(without_m - with_m)))`
    },
    {
      id: "basic-t1-16",
      category: "기본 강의",
      type: "1유형",
      num: "16",
      fileLabel: "mtcars.csv",
      title: "[작업형 1유형] 조건 필터링 및 최댓값 행 추출",
      desc: "vs변수가 0이 아닌 차량 중에 mpg 값이 가장 큰 차량의 hp 값을 출력하시오.",
      dataInfo: MTCARS_INFO,
      files: { "mtcars.csv": MTCARS_CSV },
      starter: MTCARS_STARTER,
      answer: "65",
      solution: `import pandas as pd
df = pd.read_csv("mtcars.csv")
df = df[df['vs'] != 0]
df = df.sort_values('mpg', ascending=False)
print(df['hp'].iloc[0])`
    },
    {
      id: "basic-t1-17",
      category: "기본 강의",
      type: "1유형",
      num: "17",
      fileLabel: "mtcars.csv",
      title: "[작업형 1유형] gear 그룹별 표준편차 차이",
      desc: "gear 변수값이 3, 4인 두 그룹의 hp 표준편차값의 차이를 절대값으로 반올림하여 소수점 첫째자리까지 출력하시오.",
      dataInfo: MTCARS_INFO,
      files: { "mtcars.csv": MTCARS_CSV },
      starter: MTCARS_STARTER,
      answer: "21.8",
      solution: `import pandas as pd
df = pd.read_csv("mtcars.csv")
gear3 = df[df['gear'] == 3]
gear4 = df[df['gear'] == 4]
std3 = gear3['hp'].std()
std4 = gear4['hp'].std()
print(round(abs(std3 - std4), 1))`
    },
    {
      id: "basic-t1-18",
      category: "기본 강의",
      type: "1유형",
      num: "18",
      fileLabel: "mtcars.csv",
      title: "[작업형 1유형] gear 그룹별 평균 및 제3사분위수",
      desc: "gear 변수의 값별로 그룹화하여 mpg평균값을 산출하고 평균값이 높은 그룹의 mpg 제3사분위수 값을 구하시오.",
      dataInfo: MTCARS_INFO,
      files: { "mtcars.csv": MTCARS_CSV },
      starter: MTCARS_STARTER,
      answer: "28.075",
      solution: `import pandas as pd
df = pd.read_csv("mtcars.csv")
df = df.loc[:, ['gear', 'mpg']]
# print(df.groupby('gear').mean())  # gear 4 그룹이 제일 높음
gear4 = df[df['gear'] == 4]
print(gear4['mpg'].quantile(0.75))`
    },
    {
      id: "basic-t1-19",
      category: "기본 강의",
      type: "1유형",
      num: "19",
      fileLabel: "mtcars.csv",
      title: "[작업형 1유형] 상위 7번째 값 치환 후 평균",
      desc: "hp 항목의 상위 7번째 값으로 상위 7개 값을 변환한 후, hp가 150 이상인 데이터를 추출하여 hp의 평균값을 반올림하여 정수로 출력하시오.",
      dataInfo: MTCARS_INFO,
      files: { "mtcars.csv": MTCARS_CSV },
      starter: MTCARS_STARTER,
      answer: "187",
      solution: `import pandas as pd
import numpy as np
df = pd.read_csv("mtcars.csv")
df = df.sort_values('hp', ascending=False)
df = df.reset_index(drop=True)
top7 = df['hp'].loc[6]  # top7 = 205
df['hp'] = np.where(df['hp'] >= top7, top7, df['hp'])
cond1 = (df['hp'] >= 150)
df = df[cond1]
print(round(df['hp'].mean()))`
    },
    {
      id: "basic-t1-20",
      category: "기본 강의",
      type: "1유형",
      num: "20",
      fileLabel: "mtcars.csv",
      title: "[작업형 1유형] 문자열 포함 차량 필터링",
      desc: "car변수에 Merc 문구가 포함된 자동차의 mpg 평균값을 반올림하여 정수로 출력하시오.",
      dataInfo: MTCARS_INFO,
      files: { "mtcars.csv": MTCARS_CSV },
      starter: MTCARS_STARTER,
      answer: "19",
      solution: `import pandas as pd
df = pd.read_csv("mtcars.csv")
df2 = df[df['car'].str.contains("Merc")]
print(round(df2['mpg'].mean()))`
    },
    {
      id: "basic-t1-21",
      category: "기본 강의",
      type: "1유형",
      num: "21",
      fileLabel: "df (인라인 생성)",
      title: "[작업형 1유형] 22년 1분기 매출액 구하기",
      desc: "'22년 1분기 매출액을 구하시오. (매출액 = 판매수 * 개당수익)",
      dataInfo: "- 날짜, 제품, 판매수, 개당수익 컬럼을 가진 판매 DataFrame",
      starter: SALES_STARTER,
      answer: "11900",
      solution: `${SALES_STARTER}
# (풀이1) year, month 추출
df['날짜'] = pd.to_datetime(df['날짜'])
df['매출액'] = df['판매수'] * df['개당수익']
df['year'] = df['날짜'].dt.year
df['month'] = df['날짜'].dt.month
df22 = df[df['year'] == 2022]
m1 = df22[df22['month'] == 1]['매출액'].sum()
m2 = df22[df22['month'] == 2]['매출액'].sum()
m3 = df22[df22['month'] == 3]['매출액'].sum()
print(m1 + m2 + m3)

# (풀이2) between 활용
# df_after = df[df['날짜'].between('2022-01-01', '2022-03-31')]
# print(df_after['매출액'].sum())`
    },
    {
      id: "basic-t1-22",
      category: "기본 강의",
      type: "1유형",
      num: "22",
      fileLabel: "df (인라인 생성)",
      title: "[작업형 1유형] 22년과 23년 매출액 차이",
      desc: "'22년과 '23년의 총 매출액 차이를 절대값으로 구하시오. (매출액 = 판매수 * 개당수익)",
      dataInfo: "- 날짜, 제품, 판매수, 개당수익 컬럼을 가진 판매 DataFrame",
      starter: SALES_STARTER,
      answer: "48600",
      solution: `${SALES_STARTER}
df['날짜'] = pd.to_datetime(df['날짜'])
df['year'] = df['날짜'].dt.year
df['매출액'] = df['판매수'] * df['개당수익']
df22_sum = df[df['year'] == 2022]['매출액'].sum()
df23_sum = df[df['year'] == 2023]['매출액'].sum()
print(abs(df22_sum - df23_sum))`
    },
    {
      id: "basic-t1-23",
      category: "기본 강의",
      type: "1유형",
      num: "23",
      fileLabel: "df (인라인 생성)",
      title: "[작업형 1유형] 23년 총 매출액 큰 제품의 판매수",
      desc: "'23년 총 매출액이 큰 제품의 23년 판매수를 구하시오. (매출액 = 판매수 * 개당수익)",
      dataInfo: "- 날짜, 제품, 판매수, 개당수익 컬럼을 가진 판매 DataFrame",
      starter: SALES_STARTER,
      answer: "80",
      solution: `${SALES_STARTER}
df['날짜'] = pd.to_datetime(df['날짜'])
df['year'] = df['날짜'].dt.year
df['매출액'] = df['판매수'] * df['개당수익']
df = df[df['year'] == 2023]
df_a = df[df['제품'] == 'A']
df_b = df[df['제품'] == 'B']
# A_sales = df_a['매출액'].sum(), B_sales = df_b['매출액'].sum()
A_sum = df_a['판매수'].sum()
print(A_sum)`
    },
    {
      id: "basic-t1-24",
      category: "기본 강의",
      type: "1유형",
      num: "24",
      fileLabel: "df (인라인 생성)",
      title: "[작업형 1유형] 특정 매출액 범위 데이터 수",
      desc: "매출액이 4천원 초과, 1만원 미만인 데이터 수를 출력하시오. (매출액 = 판매수 * 개당수익)",
      dataInfo: "- 날짜, 제품, 판매수, 개당수익 컬럼을 가진 판매 DataFrame",
      starter: SALES_STARTER,
      answer: "4",
      solution: `${SALES_STARTER}
df['매출액'] = df['판매수'] * df['개당수익']
cond1 = (df['매출액'] > 4000)
cond2 = (df['매출액'] < 10000)
print(len(df[cond1 & cond2]))`
    },
    {
      id: "basic-t1-25",
      category: "기본 강의",
      type: "1유형",
      num: "25",
      fileLabel: "df (인라인 생성)",
      title: "[작업형 1유형] 특정 날짜·시간대 판매수 합계",
      desc: "23년 9월 24일 16:00~22:00 사이에 전체 제품의 판매수를 구하시오.",
      dataInfo: "- time(datetime), 물품, 판매수, 개당수익 컬럼을 가진 시계열 DataFrame",
      starter: TIME_STARTER,
      answer: "25",
      solution: `${TIME_STARTER}
# (풀이1) between 활용
df['time'] = pd.to_datetime(df['time'])
df = df[df['time'].between('2023-09-24 16:00:00', '2023-09-24 22:00:00')]
print(df['판매수'].sum())

# (풀이2) index 설정 후 loc 필터링
# df = df.set_index('time')
# df = df.loc[(df.index >= '2023-09-24 16:00:00') & (df.index <= '2023-09-24 22:00:00')]
# print(df['판매수'].sum())`
    },
    {
      id: "basic-t1-26",
      category: "기본 강의",
      type: "1유형",
      num: "26",
      fileLabel: "df (인라인 생성)",
      title: "[작업형 1유형] 시간 인덱스 B물품 매출액 총합",
      desc: "9월 25일 00:00~12:00 까지의 B물품의 매출액 총합을 구하시오. (매출액 = 판매수 * 개당수익)",
      dataInfo: "- time이 인덱스로 설정된 시계열 DataFrame (물품, 판매수, 개당수익)",
      starter: TIME_INDEX_STARTER,
      answer: "26500",
      solution: `${TIME_INDEX_STARTER}
df['매출액'] = df['판매수'] * df['개당수익']
df = df.loc[(df.index >= '2023-09-25 00:00:00') & (df.index <= '2023-09-25 12:00:00')]
df = df[df['물품'] == 'B']
print(df['매출액'].sum())`
    },
    {
      id: "basic-t1-27",
      category: "기본 강의",
      type: "1유형",
      num: "27",
      fileLabel: "df (인라인 생성)",
      title: "[작업형 1유형] 시간 인덱스 A물품 매출액 총합",
      desc: "9월 24일 12:00~24:00 까지의 A물품의 매출액 총합을 구하시오. (매출액 = 판매수 * 개당수익)",
      dataInfo: "- time이 인덱스로 설정된 시계열 DataFrame (물품, 판매수, 개당수익)",
      starter: TIME_INDEX_STARTER,
      answer: "10000",
      solution: `${TIME_INDEX_STARTER}
df['매출액'] = df['판매수'] * df['개당수익']
# 주의: 24:00:00은 입력할 수 없으므로 23:59:59로 지정
df = df.loc[(df.index >= '2023-09-24 12:00:00') & (df.index <= '2023-09-24 23:59:59')]
df = df[df['물품'] == 'A']
print(df['매출액'].sum())`
    }
  ];

  window.PROBLEM_SETS.push(...basicType1Problems);
})();
