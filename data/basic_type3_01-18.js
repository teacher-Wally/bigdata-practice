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

  const MTCARS_INFO = "- mtcars.csv (32개 자동차 모델 데이터)<br>- 주요 컬럼: car, mpg(연비), cyl, disp, hp, drat, wt, qsec, vs, am, gear, carb";
  const MTCARS_STARTER = `import pandas as pd
import numpy as np
import scipy.stats as stats

df = pd.read_csv("mtcars.csv")
`;

  const TITANIC_URL = "https://raw.githubusercontent.com/mwaskom/seaborn-data/master/titanic.csv";

  const basicType3Problems = [
    {
      id: "basic-t3-01",
      category: "기본 강의",
      type: "3유형",
      num: "01",
      fileLabel: "mtcars.csv",
      title: "[작업형 3유형] 단일표본 t검정 (양측검정)",
      desc: "mtcars 데이터셋의 mpg열 데이터의 평균이 20과 같다고 할 수 있는지 검정하고, p-value(소수점 넷째 자리까지 반올림)와 귀무가설 검정 결과를 구하시오. (유의수준 5%, 결과는 '채택' 또는 '기각' 입력)",
      dataInfo: MTCARS_INFO,
      files: { "mtcars.csv": MTCARS_CSV },
      starter: MTCARS_STARTER,
      answer: "채택",
      fields: [
        { label: "p-value", placeholder: "소수점 넷째 자리", answer: "0.9328" },
        { label: "검정 결과", placeholder: "'채택' 또는 '기각'", answer: "채택" }
      ],
      solution: `${MTCARS_STARTER}
# 1. 정규성 검정
stat_s, p_s = stats.shapiro(df['mpg'])
print('Shapiro:', round(stat_s, 4), round(p_s, 4))

# 2. 단일표본 t-검정 (정규성 만족)
statistic, pvalue = stats.ttest_1samp(df['mpg'], popmean=20, alternative='two-sided')
print(round(statistic, 4), round(pvalue, 4))
print('채택' if pvalue >= 0.05 else '기각')`
    },
    {
      id: "basic-t3-02",
      category: "기본 강의",
      type: "3유형",
      num: "02",
      fileLabel: "mtcars.csv",
      title: "[작업형 3유형] 단일표본 t검정 (단측검정: 크다)",
      desc: "mtcars 데이터셋의 mpg열 데이터의 평균이 17보다 크다고 할 수 있는지 검정하고, p-value(소수점 넷째 자리까지 반올림)와 귀무가설 검정 결과를 구하시오. (유의수준 5%, 결과는 '채택' 또는 '기각' 입력)",
      dataInfo: MTCARS_INFO,
      files: { "mtcars.csv": MTCARS_CSV },
      starter: MTCARS_STARTER,
      answer: "기각",
      fields: [
        { label: "p-value", placeholder: "소수점 넷째 자리", answer: "0.0034" },
        { label: "검정 결과", placeholder: "'채택' 또는 '기각'", answer: "기각" }
      ],
      solution: `${MTCARS_STARTER}
# H0: mpg 평균 <= 17, H1: mpg 평균 > 17
statistic, pvalue = stats.ttest_1samp(df['mpg'], popmean=17, alternative='greater')
print(round(statistic, 4), round(pvalue, 4))
print('채택' if pvalue >= 0.05 else '기각')`
    },
    {
      id: "basic-t3-03",
      category: "기본 강의",
      type: "3유형",
      num: "03",
      fileLabel: "mtcars.csv",
      title: "[작업형 3유형] 단일표본 t검정 (단측검정: 작다)",
      desc: "mtcars 데이터셋의 mpg열 데이터의 평균이 17보다 작다고 할 수 있는지 검정하고, p-value(소수점 넷째 자리까지 반올림)와 귀무가설 검정 결과를 구하시오. (유의수준 5%, 결과는 '채택' 또는 '기각' 입력)",
      dataInfo: MTCARS_INFO,
      files: { "mtcars.csv": MTCARS_CSV },
      starter: MTCARS_STARTER,
      answer: "채택",
      fields: [
        { label: "p-value", placeholder: "소수점 넷째 자리", answer: "0.9966" },
        { label: "검정 결과", placeholder: "'채택' 또는 '기각'", answer: "채택" }
      ],
      solution: `${MTCARS_STARTER}
# H0: mpg 평균 >= 17, H1: mpg 평균 < 17
statistic, pvalue = stats.ttest_1samp(df['mpg'], popmean=17, alternative='less')
print(round(statistic, 4), round(pvalue, 4))
print('채택' if pvalue >= 0.05 else '기각')`
    },
    {
      id: "basic-t3-04",
      category: "기본 강의",
      type: "3유형",
      num: "04",
      fileLabel: "data/t3_04.csv",
      title: "[작업형 3유형] 대응표본(쌍체) t검정 (양측검정)",
      desc: "다음은 혈압약을 먹은 전,후의 혈압 데이터이다. 혈압약을 먹기 전, 후의 차이가 있는지 쌍체 t검정을 실시하고, p-value(소수점 넷째 자리까지 반올림)와 귀무가설 검정 결과를 구하시오. (유의수준 5%, 결과는 '채택' 또는 '기각' 입력)",
      dataInfo: "- data/t3_04.csv (13행 2열)<br>- before: 복용 전 혈압, after: 복용 후 혈압",
      setupPy: `import os, pandas as pd
os.makedirs("data", exist_ok=True)
pd.DataFrame({
    'before': [120, 135, 122, 124, 135, 122, 145, 160, 155, 142, 144, 135, 167],
    'after':  [110, 132, 123, 119, 123, 115, 140, 162, 142, 138, 135, 142, 160]
}).to_csv("data/t3_04.csv", index=False)
`,
      starter: `import pandas as pd
import scipy.stats as stats

df = pd.read_csv("data/t3_04.csv")
`,
      answer: "기각",
      fields: [
        { label: "p-value", placeholder: "소수점 넷째 자리", answer: "0.0086" },
        { label: "검정 결과", placeholder: "'채택' 또는 '기각'", answer: "기각" }
      ],
      solution: `import pandas as pd
import scipy.stats as stats

df = pd.read_csv("data/t3_04.csv")

# 1. 차이값 정규성 검정
stat_s, p_s = stats.shapiro(df['after'] - df['before'])
print('Shapiro:', round(stat_s, 4), round(p_s, 4))

# 2. 대응표본 t검정
statistic, pvalue = stats.ttest_rel(df['after'], df['before'], alternative='two-sided')
print(round(statistic, 4), round(pvalue, 4))
print('채택' if pvalue >= 0.05 else '기각')`
    },
    {
      id: "basic-t3-05",
      category: "기본 강의",
      type: "3유형",
      num: "05",
      fileLabel: "data/t3_05.csv",
      title: "[작업형 3유형] 대응표본(쌍체) t검정 (단측검정: 감소)",
      desc: "혈압약을 먹은 후 혈압이 감소했는지 확인하기 위해 쌍체 t검정을 실시하고, p-value(소수점 넷째 자리까지 반올림)와 귀무가설 검정 결과를 구하시오. (유의수준 5%, 결과는 '채택' 또는 '기각' 입력)",
      dataInfo: "- data/t3_05.csv (13행 2열)<br>- before: 복용 전 혈압, after: 복용 후 혈압",
      setupPy: `import os, pandas as pd
os.makedirs("data", exist_ok=True)
pd.DataFrame({
    'before': [120, 135, 122, 124, 135, 122, 145, 160, 155, 142, 144, 135, 167],
    'after':  [110, 132, 123, 119, 123, 115, 140, 162, 142, 138, 135, 142, 160]
}).to_csv("data/t3_05.csv", index=False)
`,
      starter: `import pandas as pd
import scipy.stats as stats

df = pd.read_csv("data/t3_05.csv")
`,
      answer: "기각",
      fields: [
        { label: "p-value", placeholder: "소수점 넷째 자리", answer: "0.0043" },
        { label: "검정 결과", placeholder: "'채택' 또는 '기각'", answer: "기각" }
      ],
      solution: `import pandas as pd
import scipy.stats as stats

df = pd.read_csv("data/t3_05.csv")

# H0: after - before >= 0, H1: after - before < 0
statistic, pvalue = stats.ttest_rel(df['after'], df['before'], alternative='less')
print(round(statistic, 4), round(pvalue, 4))
print('채택' if pvalue >= 0.05 else '기각')`
    },
    {
      id: "basic-t3-06",
      category: "기본 강의",
      type: "3유형",
      num: "06",
      fileLabel: "data/t3_06.csv",
      title: "[작업형 3유형] 독립표본 t검정 (양측검정)",
      desc: "A그룹과 B그룹 인원의 혈압 데이터에서 두 그룹의 혈압평균이 다르다고 할 수 있는지 독립표본 t검정을 실시하고, p-value(소수점 넷째 자리까지 반올림)와 귀무가설 검정 결과를 구하시오. (유의수준 5%, 결과는 '채택' 또는 '기각' 입력)",
      dataInfo: "- data/t3_06.csv (13행 2열)<br>- A: A그룹 혈압, B: B그룹 혈압",
      setupPy: `import os, pandas as pd
os.makedirs("data", exist_ok=True)
pd.DataFrame({
    'A': [120, 135, 122, 124, 135, 122, 145, 160, 155, 142, 144, 135, 167],
    'B': [110, 132, 123, 119, 123, 115, 140, 162, 142, 138, 135, 142, 160]
}).to_csv("data/t3_06.csv", index=False)
`,
      starter: `import pandas as pd
import scipy.stats as stats

df = pd.read_csv("data/t3_06.csv")
`,
      answer: "채택",
      fields: [
        { label: "p-value", placeholder: "소수점 넷째 자리", answer: "0.4207" },
        { label: "검정 결과", placeholder: "'채택' 또는 '기각'", answer: "채택" }
      ],
      solution: `import pandas as pd
import scipy.stats as stats

df = pd.read_csv("data/t3_06.csv")

# 1. 정규성 검정 & 등분산성 검정
print('Shapiro A:', stats.shapiro(df['A']))
print('Shapiro B:', stats.shapiro(df['B']))
print('Bartlett:', stats.bartlett(df['A'], df['B']))

# 2. 독립표본 t검정
statistic, pvalue = stats.ttest_ind(df['A'], df['B'], equal_var=True, alternative='two-sided')
print(round(statistic, 4), round(pvalue, 4))
print('채택' if pvalue >= 0.05 else '기각')`
    },
    {
      id: "basic-t3-07",
      category: "기본 강의",
      type: "3유형",
      num: "07",
      fileLabel: "data/t3_07.csv",
      title: "[작업형 3유형] 독립표본 t검정 (단측검정: 크다)",
      desc: "A그룹의 혈압 평균이 B그룹보다 크다고 할 수 있는지 독립표본 t검정을 실시하고, p-value(소수점 넷째 자리까지 반올림)와 귀무가설 검정 결과를 구하시오. (유의수준 5%, 결과는 '채택' 또는 '기각' 입력)",
      dataInfo: "- data/t3_07.csv (13행 2열)<br>- A: A그룹 혈압, B: B그룹 혈압",
      setupPy: `import os, pandas as pd
os.makedirs("data", exist_ok=True)
pd.DataFrame({
    'A': [120, 135, 122, 124, 135, 122, 145, 160, 155, 142, 144, 135, 167],
    'B': [110, 132, 123, 119, 123, 115, 140, 162, 142, 138, 135, 142, 160]
}).to_csv("data/t3_07.csv", index=False)
`,
      starter: `import pandas as pd
import scipy.stats as stats

df = pd.read_csv("data/t3_07.csv")
`,
      answer: "채택",
      fields: [
        { label: "p-value", placeholder: "소수점 넷째 자리", answer: "0.2104" },
        { label: "검정 결과", placeholder: "'채택' 또는 '기각'", answer: "채택" }
      ],
      solution: `import pandas as pd
import scipy.stats as stats

df = pd.read_csv("data/t3_07.csv")

# H0: A <= B, H1: A > B
statistic, pvalue = stats.ttest_ind(df['A'], df['B'], equal_var=True, alternative='greater')
print(round(statistic, 4), round(pvalue, 4))
print('채택' if pvalue >= 0.05 else '기각')`
    },
    {
      id: "basic-t3-08",
      category: "기본 강의",
      type: "3유형",
      num: "08",
      fileLabel: "data/t3_08.csv",
      title: "[작업형 3유형] 분산분석(ANOVA) - 그룹별 컬럼 형태",
      desc: "A, B, C 세 그룹의 성적 평균이 같다고 할 수 있는지 ANOVA 분석을 실시하고, p-value(소수점 넷째 자리까지 반올림)와 귀무가설 검정 결과를 구하시오. (유의수준 5%, 결과는 '채택' 또는 '기각' 입력)",
      dataInfo: "- data/t3_08.csv (13행 3열)<br>- A, B, C: 각 그룹 인원의 성적",
      setupPy: `import os, pandas as pd
os.makedirs("data", exist_ok=True)
pd.DataFrame({
    'A': [120, 135, 122, 124, 135, 122, 145, 160, 155, 142, 144, 135, 167],
    'B': [110, 132, 123, 119, 123, 115, 140, 162, 142, 138, 135, 142, 160],
    'C': [130, 120, 115, 122, 133, 144, 122, 120, 110, 134, 125, 122, 122]
}).to_csv("data/t3_08.csv", index=False)
`,
      starter: `import pandas as pd
import scipy.stats as stats

df = pd.read_csv("data/t3_08.csv")
`,
      answer: "기각",
      fields: [
        { label: "p-value", placeholder: "소수점 넷째 자리", answer: "0.0346" },
        { label: "검정 결과", placeholder: "'채택' 또는 '기각'", answer: "기각" }
      ],
      solution: `import pandas as pd
import scipy.stats as stats

df = pd.read_csv("data/t3_08.csv")

# 1. 정규성 및 등분산성 확인
print(stats.shapiro(df['A']))
print(stats.shapiro(df['B']))
print(stats.shapiro(df['C']))
print(stats.bartlett(df['A'], df['B'], df['C']))

# 2. 일원배치 분산분석 (F_oneway)
statistic, pvalue = stats.f_oneway(df['A'], df['B'], df['C'])
print(round(statistic, 4), round(pvalue, 4))
print('채택' if pvalue >= 0.05 else '기각')`
    },
    {
      id: "basic-t3-09",
      category: "기본 강의",
      type: "3유형",
      num: "09",
      fileLabel: "data/t3_09.csv",
      title: "[작업형 3유형] 분산분석(ANOVA) - Long 형태 데이터",
      desc: "항목(A, B, C)과 성적(value) 컬럼으로 구성된 데이터에서 세 그룹의 평균이 같은지 ANOVA 분석을 실시하고, p-value(소수점 넷째 자리까지 반올림)와 귀무가설 검정 결과를 구하시오. (유의수준 5%, 결과는 '채택' 또는 '기각' 입력)",
      dataInfo: "- data/t3_09.csv (39행 2열)<br>- 항목(A, B, C), value(성적)",
      setupPy: `import os, pandas as pd
os.makedirs("data", exist_ok=True)
pd.DataFrame({
    '항목': ['A']*13 + ['B']*13 + ['C']*13,
    'value': [120, 135, 122, 124, 135, 122, 145, 160, 155, 142, 144, 135, 167,
              110, 132, 123, 119, 123, 115, 140, 162, 142, 138, 135, 142, 160,
              130, 120, 115, 122, 133, 144, 122, 120, 110, 134, 125, 122, 122]
}).to_csv("data/t3_09.csv", index=False)
`,
      starter: `import pandas as pd
import scipy.stats as stats

df = pd.read_csv("data/t3_09.csv")
`,
      answer: "기각",
      fields: [
        { label: "p-value", placeholder: "소수점 넷째 자리", answer: "0.0346" },
        { label: "검정 결과", placeholder: "'채택' 또는 '기각'", answer: "기각" }
      ],
      solution: `import pandas as pd
import scipy.stats as stats

df = pd.read_csv("data/t3_09.csv")

a = df[df['항목'] == 'A']['value']
b = df[df['항목'] == 'B']['value']
c = df[df['항목'] == 'C']['value']

statistic, pvalue = stats.f_oneway(a, b, c)
print(round(statistic, 4), round(pvalue, 4))
print('채택' if pvalue >= 0.05 else '기각')`
    },
    {
      id: "basic-t3-10",
      category: "기본 강의",
      type: "3유형",
      num: "10",
      fileLabel: "data/t3_10.csv",
      title: "[작업형 3유형] 카이제곱 적합도 검정 (동일 비율)",
      desc: "랜덤박스에서 100번 상품을 꺼낸 데이터(A, B, C, D)를 보고 상품이 동일한 비율로 들어있다고 할 수 있는지 검정하고, p-value(소수점 넷째 자리까지 반올림)와 귀무가설 검정 결과를 구하시오. (유의수준 5%, 결과는 '채택' 또는 '기각' 입력)",
      dataInfo: "- data/t3_10.csv (1행 4열: A=30, B=20, C=15, D=35)",
      setupPy: `import os, pandas as pd
os.makedirs("data", exist_ok=True)
pd.DataFrame([[30, 20, 15, 35]], columns=['A', 'B', 'C', 'D']).to_csv("data/t3_10.csv", index=False)
`,
      starter: `import pandas as pd
from scipy.stats import chisquare

df = pd.read_csv("data/t3_10.csv")
`,
      answer: "기각",
      fields: [
        { label: "p-value", placeholder: "소수점 넷째 자리", answer: "0.0186" },
        { label: "검정 결과", placeholder: "'채택' 또는 '기각'", answer: "기각" }
      ],
      solution: `import pandas as pd
from scipy.stats import chisquare

df = pd.read_csv("data/t3_10.csv")

f_obs = df.iloc[0]
f_exp = [25, 25, 25, 25]

statistic, pvalue = chisquare(f_obs=f_obs, f_exp=f_exp)
print('통계량:', round(statistic, 4), 'p-value:', round(pvalue, 4))
print('채택' if pvalue >= 0.05 else '기각')`
    },
    {
      id: "basic-t3-11",
      category: "기본 강의",
      type: "3유형",
      num: "11",
      fileLabel: "data/t3_11.csv",
      title: "[작업형 3유형] 카이제곱 적합도 검정 (지정 비율)",
      desc: "랜덤박스에서 150번 상품을 꺼낸 데이터를 보고 상품별로 A 30%, B 15%, C 55% 비율로 들어있다고 할 수 있는지 검정하고, p-value(소수점 넷째 자리까지 반올림)와 귀무가설 검정 결과를 구하시오. (유의수준 5%, 결과는 '채택' 또는 '기각' 입력)",
      dataInfo: "- data/t3_11.csv (1행 3열: A=50, B=25, C=75)",
      setupPy: `import os, pandas as pd
os.makedirs("data", exist_ok=True)
pd.DataFrame([[50, 25, 75]], columns=['A', 'B', 'C']).to_csv("data/t3_11.csv", index=False)
`,
      starter: `import pandas as pd
from scipy.stats import chisquare

df = pd.read_csv("data/t3_11.csv")
`,
      answer: "채택",
      fields: [
        { label: "p-value", placeholder: "소수점 넷째 자리", answer: "0.4688" },
        { label: "검정 결과", placeholder: "'채택' 또는 '기각'", answer: "채택" }
      ],
      solution: `import pandas as pd
from scipy.stats import chisquare

df = pd.read_csv("data/t3_11.csv")

f_obs = df.iloc[0]
f_exp = [150 * 0.3, 150 * 0.15, 150 * 0.55]

statistic, pvalue = chisquare(f_obs=f_obs, f_exp=f_exp)
print('통계량:', round(statistic, 4), 'p-value:', round(pvalue, 4))
print('채택' if pvalue >= 0.05 else '기각')`
    },
    {
      id: "basic-t3-12",
      category: "기본 강의",
      type: "3유형",
      num: "12",
      fileLabel: "data/t3_12.csv",
      title: "[작업형 3유형] 카이제곱 독립성 검정 (교차표)",
      desc: "연령대(10대, 20대)에 따라 먹는 아이스크림(딸기, 초코, 바닐라)의 차이가 있는지 독립성 검정을 실시하고, p-value(소수점 넷째 자리까지 반올림)와 귀무가설 검정 결과를 구하시오. (유의수준 5%, 결과는 '채택' 또는 '기각' 입력)",
      dataInfo: "- data/t3_12.csv (2행 3열 교차표)<br>- 인덱스: 10대, 20대 / 컬럼: 딸기, 초코, 바닐라",
      setupPy: `import os, pandas as pd
os.makedirs("data", exist_ok=True)
pd.DataFrame([[200, 190, 250], [220, 250, 300]],
             columns=['딸기', '초코', '바닐라'],
             index=['10대', '20대']).to_csv("data/t3_12.csv")
`,
      starter: `import pandas as pd
from scipy.stats import chi2_contingency

df = pd.read_csv("data/t3_12.csv", index_col=0)
`,
      answer: "채택",
      fields: [
        { label: "p-value", placeholder: "소수점 넷째 자리", answer: "0.4256" },
        { label: "검정 결과", placeholder: "'채택' 또는 '기각'", answer: "채택" }
      ],
      solution: `import pandas as pd
from scipy.stats import chi2_contingency

df = pd.read_csv("data/t3_12.csv", index_col=0)

statistic, pvalue, dof, expected = chi2_contingency(df)
print('통계량:', round(statistic, 4), 'p-value:', round(pvalue, 4), '자유도:', dof)
print('채택' if pvalue >= 0.05 else '기각')`
    },
    {
      id: "basic-t3-13",
      category: "기본 강의",
      type: "3유형",
      num: "13",
      fileLabel: "data/t3_13.csv",
      title: "[작업형 3유형] 카이제곱 독립성 검정 (crosstab)",
      desc: "아이스크림, 연령, 인원 컬럼으로 구성된 데이터에서 pd.crosstab을 이용해 교차표를 만든 뒤 독립성 검정을 실시하고, p-value(소수점 넷째 자리까지 반올림)와 귀무가설 검정 결과를 구하시오. (유의수준 5%, 결과는 '채택' 또는 '기각' 입력)",
      dataInfo: "- data/t3_13.csv (6행 3열: 아이스크림, 연령, 인원)",
      setupPy: `import os, pandas as pd
os.makedirs("data", exist_ok=True)
pd.DataFrame({
    '아이스크림': ['딸기', '초코', '바닐라', '딸기', '초코', '바닐라'],
    '연령': ['10대', '10대', '10대', '20대', '20대', '20대'],
    '인원': [200, 190, 250, 220, 250, 300]
}).to_csv("data/t3_13.csv", index=False)
`,
      starter: `import pandas as pd
from scipy.stats import chi2_contingency

df = pd.read_csv("data/t3_13.csv")
`,
      answer: "채택",
      fields: [
        { label: "p-value", placeholder: "소수점 넷째 자리", answer: "0.4256" },
        { label: "검정 결과", placeholder: "'채택' 또는 '기각'", answer: "채택" }
      ],
      solution: `import pandas as pd
from scipy.stats import chi2_contingency

df = pd.read_csv("data/t3_13.csv")

table = pd.crosstab(index=df['연령'], columns=df['아이스크림'], values=df['인원'], aggfunc='sum')
statistic, pvalue, dof, expected = chi2_contingency(table)
print('통계량:', round(statistic, 4), 'p-value:', round(pvalue, 4))
print('채택' if pvalue >= 0.05 else '기각')`
    },
    {
      id: "basic-t3-14",
      category: "기본 강의",
      type: "3유형",
      num: "14",
      fileLabel: "data/t3_14.csv",
      title: "[작업형 3유형] 타이타닉 성별과 생존여부 독립성 검정",
      desc: "타이타닉 데이터에서 성별(sex)과 생존여부(survived) 변수 간 독립성 검정을 실시하고, p-value(소수점 넷째 자리까지 반올림)와 귀무가설 검정 결과를 구하시오. (유의수준 5%, 결과는 '채택' 또는 '기각' 입력)",
      dataInfo: "- data/t3_14.csv (타이타닉 승객 데이터 891행)",
      files: { "_raw_titanic.csv": { url: TITANIC_URL } },
      setupPy: `import os, pandas as pd
os.makedirs("data", exist_ok=True)
pd.read_csv("_raw_titanic.csv").to_csv("data/t3_14.csv", index=False)
`,
      starter: `import pandas as pd
from scipy.stats import chi2_contingency

df = pd.read_csv("data/t3_14.csv")
`,
      answer: "기각",
      fields: [
        { label: "p-value", placeholder: "소수점 넷째 자리 (예: 0.0000)", answer: "0.0000", answers: ["0.0000", "0.0", "0"] },
        { label: "검정 결과", placeholder: "'채택' 또는 '기각'", answer: "기각" }
      ],
      solution: `import pandas as pd
from scipy.stats import chi2_contingency

df = pd.read_csv("data/t3_14.csv")

table = pd.crosstab(df['sex'], df['survived'])
statistic, pvalue, dof, expected = chi2_contingency(table)
print('통계량:', round(statistic, 4), 'p-value:', round(pvalue, 4))
print('채택' if pvalue >= 0.05 else '기각')`
    },
    {
      id: "basic-t3-15",
      category: "기본 강의",
      type: "3유형",
      num: "15",
      fileLabel: "data/t3_15.csv",
      title: "[작업형 3유형] 다중선형회귀분석 (결정계수 R²)",
      desc: "당뇨병 데이터셋에서 age, sex, bmi를 독립변수로, target을 종속변수로 하여 다중선형회귀분석을 수행하고 결정계수(Rsq)를 반올림하여 소수점 둘째자리까지 구하시오.",
      dataInfo: "- data/t3_15.csv (442행 11열: age, sex, bmi, bp, s1~s6, target)",
      setupPy: `import os, pandas as pd
from sklearn.datasets import load_diabetes
os.makedirs("data", exist_ok=True)
_dia = load_diabetes()
_df = pd.DataFrame(_dia.data, columns=_dia.feature_names)
_df['target'] = _dia.target
_df.to_csv("data/t3_15.csv", index=False)
`,
      starter: `import pandas as pd
import numpy as np

df = pd.read_csv("data/t3_15.csv")
`,
      answer: "0.35",
      answers: ["0.35", "0.351"],
      solution: `import pandas as pd
import numpy as np
from sklearn.linear_model import LinearRegression

df = pd.read_csv("data/t3_15.csv")
x = df[['age', 'sex', 'bmi']]
y = df['target']

# 방법1) sklearn
model = LinearRegression()
model.fit(x, y)
print('Rsq:', round(model.score(x, y), 2))
print('회귀계수:', np.round(model.coef_, 2), '절편:', round(model.intercept_, 2))

# 방법2) statsmodels
# import statsmodels.api as sm
# x_sm = sm.add_constant(x)
# model_sm = sm.OLS(y, x_sm).fit()
# print(model_sm.summary())`
    },
    {
      id: "basic-t3-16",
      category: "기본 강의",
      type: "3유형",
      num: "16",
      fileLabel: "data/t3_16.csv",
      title: "[작업형 3유형] 상관분석 및 검정",
      desc: "당뇨병 데이터셋에서 bmi와 target 간 피어슨 상관분석을 실시하여 상관계수(소수점 둘째자리), 검정통계량, 귀무가설 기각 여부를 확인하시오. (답안란에는 '기각' 또는 상관계수 0.59 입력)",
      dataInfo: "- data/t3_16.csv (442행 11열: age, sex, bmi, bp, s1~s6, target)",
      setupPy: `import os, pandas as pd
from sklearn.datasets import load_diabetes
os.makedirs("data", exist_ok=True)
_dia = load_diabetes()
_df = pd.DataFrame(_dia.data, columns=_dia.feature_names)
_df['target'] = _dia.target
_df.to_csv("data/t3_16.csv", index=False)
`,
      starter: `import pandas as pd
from scipy.stats import pearsonr

df = pd.read_csv("data/t3_16.csv")
`,
      answer: "기각",
      answers: ["기각", "0.59", "15.19"],
      solution: `import pandas as pd
from scipy.stats import pearsonr

df = pd.read_csv("data/t3_16.csv")
x = df['bmi']
y = df['target']

r, pvalue = pearsonr(x, y)
n = len(x)
statistic = r * ((n - 2) ** 0.5) / ((1 - r ** 2) ** 0.5)

print('상관계수:', round(r, 2))
print('p-value:', round(pvalue, 2))
print('검정통계량:', round(statistic, 2))
print('채택' if pvalue >= 0.05 else '기각')`
    },
    {
      id: "basic-t3-17",
      category: "기본 강의",
      type: "3유형",
      num: "17",
      fileLabel: "data/t3_17.csv",
      title: "[작업형 3유형] 로지스틱 회귀분석 - sibsp 오즈비",
      desc: "타이타닉 데이터(survived, sex, sibsp, fare)에서 성별을 female=1, male=0으로 변환한 뒤 로지스틱 회귀모형을 적합하시오. sibsp 변수가 한 단위 증가할 때 생존할 오즈가 몇 배 증가하는지 반올림하여 소수점 셋째 자리까지 구하시오.",
      dataInfo: "- data/t3_17.csv (891행 4열: survived, sex, sibsp, fare)",
      files: { "_raw_titanic.csv": { url: TITANIC_URL } },
      setupPy: `import os, pandas as pd
os.makedirs("data", exist_ok=True)
_df = pd.read_csv("_raw_titanic.csv")[['survived', 'sex', 'sibsp', 'fare']]
_df.to_csv("data/t3_17.csv", index=False)
`,
      starter: `import pandas as pd
import numpy as np

df = pd.read_csv("data/t3_17.csv")
`,
      answer: "0.669",
      solution: `import pandas as pd
import numpy as np
from sklearn.linear_model import LogisticRegression

df = pd.read_csv("data/t3_17.csv")
df['sex'] = df['sex'].map({'female': 1, 'male': 0})

x = df.drop(['survived'], axis=1)
y = df['survived']

# 방법1) sklearn (반드시 penalty=None 지정)
model1 = LogisticRegression(penalty=None)
model1.fit(x, y)
result = np.exp(model1.coef_[0, 1])  # sibsp 계수
print(round(result, 3))

# 방법2) statsmodels
# import statsmodels.api as sm
# model2 = sm.Logit(y, sm.add_constant(x)).fit()
# print(round(np.exp(model2.params['sibsp']), 3))`
    },
    {
      id: "basic-t3-18",
      category: "기본 강의",
      type: "3유형",
      num: "18",
      fileLabel: "data/t3_18.csv",
      title: "[작업형 3유형] 로지스틱 회귀분석 - 성별(여성) 오즈비",
      desc: "타이타닉 데이터(survived, sex, sibsp, fare)에서 성별을 female=1, male=0으로 변환한 뒤 로지스틱 회귀모형을 적합하시오. 여성일 경우 남성에 비해 생존할 오즈가 몇 배 증가하는지 반올림하여 소수점 셋째 자리까지 구하시오.",
      dataInfo: "- data/t3_18.csv (891행 4열: survived, sex, sibsp, fare)",
      files: { "_raw_titanic.csv": { url: TITANIC_URL } },
      setupPy: `import os, pandas as pd
os.makedirs("data", exist_ok=True)
_df = pd.read_csv("_raw_titanic.csv")[['survived', 'sex', 'sibsp', 'fare']]
_df.to_csv("data/t3_18.csv", index=False)
`,
      starter: `import pandas as pd
import numpy as np

df = pd.read_csv("data/t3_18.csv")
`,
      answer: "13.024",
      solution: `import pandas as pd
import numpy as np
from sklearn.linear_model import LogisticRegression

df = pd.read_csv("data/t3_18.csv")
df['sex'] = df['sex'].map({'female': 1, 'male': 0})

x = df.drop(['survived'], axis=1)
y = df['survived']

# 방법1) sklearn (반드시 penalty=None 지정)
model1 = LogisticRegression(penalty=None)
model1.fit(x, y)
result2 = np.exp(model1.coef_[0, 0])  # sex 계수
print(round(result2, 3))

# 방법2) statsmodels
# import statsmodels.api as sm
# model2 = sm.Logit(y, sm.add_constant(x)).fit()
# print(round(np.exp(model2.params['sex']), 3))`
    }
  ];

  window.PROBLEM_SETS.push(...basicType3Problems);
})();