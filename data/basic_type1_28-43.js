window.PROBLEM_SETS = window.PROBLEM_SETS || [];

(function () {
  const items = [
  {
    "id": "basic-t1-28",
    "category": "기본 강의",
    "type": "1유형",
    "num": "28",
    "fileLabel": "mtcars.csv",
    "title": "[작업형 1유형] 특정 문자열 포함 데이터 수",
    "desc": "car 변수 값 중에서 'Merc'를 포함하는 데이터는 몇 개 인가?",
    "dataInfo": "- mtcars.csv (32개 자동차 모델 데이터)<br>- 주요 컬럼: car, mpg(연비), cyl(실린더), disp(배기량), hp(마력), drat, wt(무게), qsec, vs, am, gear, carb",
    "files": {
      "mtcars.csv": "car,mpg,cyl,disp,hp,drat,wt,qsec,vs,am,gear,carb\nMazda RX4,21.0,6,160.0,110,3.90,2.620,16.46,0,1,4,4\nMazda RX4 Wag,21.0,6,160.0,110,3.90,2.875,17.02,0,1,4,4\nDatsun 710,22.8,4,108.0,93,3.85,2.320,18.61,1,1,4,1\nHornet 4 Drive,21.4,6,258.0,110,3.08,3.215,19.44,1,0,3,1\nHornet Sportabout,18.7,8,360.0,175,3.15,3.440,17.02,0,0,3,2\nValiant,18.1,6,225.0,105,2.76,3.460,20.22,1,0,3,1\nDuster 360,14.3,8,360.0,245,3.21,3.570,15.84,0,0,3,4\nMerc 240D,24.4,4,146.7,62,3.69,3.190,20.00,1,0,4,2\nMerc 230,22.8,4,140.8,95,3.92,3.150,22.90,1,0,4,2\nMerc 280,19.2,6,167.6,123,3.92,3.440,18.30,1,0,4,4\nMerc 280C,17.8,6,167.6,123,3.92,3.440,18.90,1,0,4,4\nMerc 450SE,16.4,8,275.8,180,3.07,4.070,17.40,0,0,3,3\nMerc 450SL,17.3,8,275.8,180,3.07,3.730,17.60,0,0,3,3\nMerc 450SLC,15.2,8,275.8,180,3.07,3.780,18.00,0,0,3,3\nCadillac Fleetwood,10.4,8,472.0,205,2.93,5.250,17.98,0,0,3,4\nLincoln Continental,10.4,8,460.0,215,3.00,5.424,17.82,0,0,3,4\nChrysler Imperial,14.7,8,440.0,230,3.23,5.345,17.42,0,0,3,4\nFiat 128,32.4,4,78.7,66,4.08,2.200,19.47,1,1,4,1\nHonda Civic,30.4,4,75.7,52,4.93,1.615,18.52,1,1,4,2\nToyota Corolla,33.9,4,71.1,65,4.22,1.835,19.90,1,1,4,1\nToyota Corona,21.5,4,120.1,97,3.70,2.465,20.01,1,0,3,1\nDodge Challenger,15.5,8,318.0,150,2.76,3.520,16.87,0,0,3,2\nAMC Javelin,15.2,8,304.0,150,3.15,3.435,17.30,0,0,3,2\nCamaro Z28,13.3,8,350.0,245,3.73,3.840,15.41,0,0,3,4\nPontiac Firebird,19.2,8,400.0,175,3.08,3.845,17.05,0,0,3,2\nFiat X1-9,27.3,4,79.0,66,4.08,1.935,18.90,1,1,4,1\nPorsche 914-2,26.0,4,120.3,91,4.43,2.140,16.70,0,1,5,2\nLotus Europa,30.4,4,95.1,113,3.77,1.513,16.90,1,1,5,2\nFord Pantera L,15.8,8,351.0,264,4.22,3.170,14.50,0,1,5,4\nFerrari Dino,19.7,6,145.0,175,3.62,2.770,15.50,0,1,5,6\nMaserati Bora,15.0,8,301.0,335,3.54,3.570,14.60,0,1,5,8\nVolvo 142E,21.4,4,121.0,109,4.11,2.780,18.60,1,1,4,2"
    },
    "starter": "import pandas as pd\nimport numpy as np\ndf = pd.read_csv(\"mtcars.csv\")\n",
    "answer": "7",
    "solution": "import pandas as pd\ndf = pd.read_csv(\"mtcars.csv\")\nresult = df[df['car'].str.contains('Merc')]\nprint(len(result))"
  },
  {
    "id": "basic-t1-29",
    "category": "기본 강의",
    "type": "1유형",
    "num": "29",
    "fileLabel": "mtcars.csv",
    "title": "[작업형 1유형] 시작·끝 문자열 조건 합계",
    "desc": "car 변수 값이 'Dino'로 끝나는 데이터와 'Porsche'로 시작하는 데이터 수의 합은?",
    "dataInfo": "- mtcars.csv (32개 자동차 모델 데이터)<br>- 주요 컬럼: car, mpg(연비), cyl(실린더), disp(배기량), hp(마력), drat, wt(무게), qsec, vs, am, gear, carb",
    "files": {
      "mtcars.csv": "car,mpg,cyl,disp,hp,drat,wt,qsec,vs,am,gear,carb\nMazda RX4,21.0,6,160.0,110,3.90,2.620,16.46,0,1,4,4\nMazda RX4 Wag,21.0,6,160.0,110,3.90,2.875,17.02,0,1,4,4\nDatsun 710,22.8,4,108.0,93,3.85,2.320,18.61,1,1,4,1\nHornet 4 Drive,21.4,6,258.0,110,3.08,3.215,19.44,1,0,3,1\nHornet Sportabout,18.7,8,360.0,175,3.15,3.440,17.02,0,0,3,2\nValiant,18.1,6,225.0,105,2.76,3.460,20.22,1,0,3,1\nDuster 360,14.3,8,360.0,245,3.21,3.570,15.84,0,0,3,4\nMerc 240D,24.4,4,146.7,62,3.69,3.190,20.00,1,0,4,2\nMerc 230,22.8,4,140.8,95,3.92,3.150,22.90,1,0,4,2\nMerc 280,19.2,6,167.6,123,3.92,3.440,18.30,1,0,4,4\nMerc 280C,17.8,6,167.6,123,3.92,3.440,18.90,1,0,4,4\nMerc 450SE,16.4,8,275.8,180,3.07,4.070,17.40,0,0,3,3\nMerc 450SL,17.3,8,275.8,180,3.07,3.730,17.60,0,0,3,3\nMerc 450SLC,15.2,8,275.8,180,3.07,3.780,18.00,0,0,3,3\nCadillac Fleetwood,10.4,8,472.0,205,2.93,5.250,17.98,0,0,3,4\nLincoln Continental,10.4,8,460.0,215,3.00,5.424,17.82,0,0,3,4\nChrysler Imperial,14.7,8,440.0,230,3.23,5.345,17.42,0,0,3,4\nFiat 128,32.4,4,78.7,66,4.08,2.200,19.47,1,1,4,1\nHonda Civic,30.4,4,75.7,52,4.93,1.615,18.52,1,1,4,2\nToyota Corolla,33.9,4,71.1,65,4.22,1.835,19.90,1,1,4,1\nToyota Corona,21.5,4,120.1,97,3.70,2.465,20.01,1,0,3,1\nDodge Challenger,15.5,8,318.0,150,2.76,3.520,16.87,0,0,3,2\nAMC Javelin,15.2,8,304.0,150,3.15,3.435,17.30,0,0,3,2\nCamaro Z28,13.3,8,350.0,245,3.73,3.840,15.41,0,0,3,4\nPontiac Firebird,19.2,8,400.0,175,3.08,3.845,17.05,0,0,3,2\nFiat X1-9,27.3,4,79.0,66,4.08,1.935,18.90,1,1,4,1\nPorsche 914-2,26.0,4,120.3,91,4.43,2.140,16.70,0,1,5,2\nLotus Europa,30.4,4,95.1,113,3.77,1.513,16.90,1,1,5,2\nFord Pantera L,15.8,8,351.0,264,4.22,3.170,14.50,0,1,5,4\nFerrari Dino,19.7,6,145.0,175,3.62,2.770,15.50,0,1,5,6\nMaserati Bora,15.0,8,301.0,335,3.54,3.570,14.60,0,1,5,8\nVolvo 142E,21.4,4,121.0,109,4.11,2.780,18.60,1,1,4,2"
    },
    "starter": "import pandas as pd\nimport numpy as np\ndf = pd.read_csv(\"mtcars.csv\")\n",
    "answer": "2",
    "solution": "import pandas as pd\ndf = pd.read_csv(\"mtcars.csv\")\nresult1 = df[df['car'].str.endswith('Dino')]\nresult2 = df[df['car'].str.startswith('Porsche')]\nprint(len(result1) + len(result2))"
  },
  {
    "id": "basic-t1-30",
    "category": "기본 강의",
    "type": "1유형",
    "num": "30",
    "fileLabel": "mtcars.csv",
    "title": "[작업형 1유형] 특정 문자열 미포함 데이터 수",
    "desc": "car 변수 값이 'Toyota'를 포함하지 않는 데이터는 몇 개 인가?",
    "dataInfo": "- mtcars.csv (32개 자동차 모델 데이터)<br>- 주요 컬럼: car, mpg(연비), cyl(실린더), disp(배기량), hp(마력), drat, wt(무게), qsec, vs, am, gear, carb",
    "files": {
      "mtcars.csv": "car,mpg,cyl,disp,hp,drat,wt,qsec,vs,am,gear,carb\nMazda RX4,21.0,6,160.0,110,3.90,2.620,16.46,0,1,4,4\nMazda RX4 Wag,21.0,6,160.0,110,3.90,2.875,17.02,0,1,4,4\nDatsun 710,22.8,4,108.0,93,3.85,2.320,18.61,1,1,4,1\nHornet 4 Drive,21.4,6,258.0,110,3.08,3.215,19.44,1,0,3,1\nHornet Sportabout,18.7,8,360.0,175,3.15,3.440,17.02,0,0,3,2\nValiant,18.1,6,225.0,105,2.76,3.460,20.22,1,0,3,1\nDuster 360,14.3,8,360.0,245,3.21,3.570,15.84,0,0,3,4\nMerc 240D,24.4,4,146.7,62,3.69,3.190,20.00,1,0,4,2\nMerc 230,22.8,4,140.8,95,3.92,3.150,22.90,1,0,4,2\nMerc 280,19.2,6,167.6,123,3.92,3.440,18.30,1,0,4,4\nMerc 280C,17.8,6,167.6,123,3.92,3.440,18.90,1,0,4,4\nMerc 450SE,16.4,8,275.8,180,3.07,4.070,17.40,0,0,3,3\nMerc 450SL,17.3,8,275.8,180,3.07,3.730,17.60,0,0,3,3\nMerc 450SLC,15.2,8,275.8,180,3.07,3.780,18.00,0,0,3,3\nCadillac Fleetwood,10.4,8,472.0,205,2.93,5.250,17.98,0,0,3,4\nLincoln Continental,10.4,8,460.0,215,3.00,5.424,17.82,0,0,3,4\nChrysler Imperial,14.7,8,440.0,230,3.23,5.345,17.42,0,0,3,4\nFiat 128,32.4,4,78.7,66,4.08,2.200,19.47,1,1,4,1\nHonda Civic,30.4,4,75.7,52,4.93,1.615,18.52,1,1,4,2\nToyota Corolla,33.9,4,71.1,65,4.22,1.835,19.90,1,1,4,1\nToyota Corona,21.5,4,120.1,97,3.70,2.465,20.01,1,0,3,1\nDodge Challenger,15.5,8,318.0,150,2.76,3.520,16.87,0,0,3,2\nAMC Javelin,15.2,8,304.0,150,3.15,3.435,17.30,0,0,3,2\nCamaro Z28,13.3,8,350.0,245,3.73,3.840,15.41,0,0,3,4\nPontiac Firebird,19.2,8,400.0,175,3.08,3.845,17.05,0,0,3,2\nFiat X1-9,27.3,4,79.0,66,4.08,1.935,18.90,1,1,4,1\nPorsche 914-2,26.0,4,120.3,91,4.43,2.140,16.70,0,1,5,2\nLotus Europa,30.4,4,95.1,113,3.77,1.513,16.90,1,1,5,2\nFord Pantera L,15.8,8,351.0,264,4.22,3.170,14.50,0,1,5,4\nFerrari Dino,19.7,6,145.0,175,3.62,2.770,15.50,0,1,5,6\nMaserati Bora,15.0,8,301.0,335,3.54,3.570,14.60,0,1,5,8\nVolvo 142E,21.4,4,121.0,109,4.11,2.780,18.60,1,1,4,2"
    },
    "starter": "import pandas as pd\nimport numpy as np\ndf = pd.read_csv(\"mtcars.csv\")\n",
    "answer": "30",
    "solution": "import pandas as pd\ndf = pd.read_csv(\"mtcars.csv\")\nresult = df[~df['car'].str.contains('Toyota')]\nprint(len(result))"
  },
  {
    "id": "basic-t1-31",
    "category": "기본 강의",
    "type": "1유형",
    "num": "31",
    "fileLabel": "mtcars.csv",
    "title": "[작업형 1유형] 다중 그룹 중앙값 중 최댓값",
    "desc": "groupby 함수를 활용해 cyl, vs 그룹별로 mpg값의 중앙값을 확인했을 때 가장 큰 중앙값은?",
    "dataInfo": "- mtcars.csv (32개 자동차 모델 데이터)<br>- 주요 컬럼: car, mpg(연비), cyl(실린더), disp(배기량), hp(마력), drat, wt(무게), qsec, vs, am, gear, carb",
    "files": {
      "mtcars.csv": "car,mpg,cyl,disp,hp,drat,wt,qsec,vs,am,gear,carb\nMazda RX4,21.0,6,160.0,110,3.90,2.620,16.46,0,1,4,4\nMazda RX4 Wag,21.0,6,160.0,110,3.90,2.875,17.02,0,1,4,4\nDatsun 710,22.8,4,108.0,93,3.85,2.320,18.61,1,1,4,1\nHornet 4 Drive,21.4,6,258.0,110,3.08,3.215,19.44,1,0,3,1\nHornet Sportabout,18.7,8,360.0,175,3.15,3.440,17.02,0,0,3,2\nValiant,18.1,6,225.0,105,2.76,3.460,20.22,1,0,3,1\nDuster 360,14.3,8,360.0,245,3.21,3.570,15.84,0,0,3,4\nMerc 240D,24.4,4,146.7,62,3.69,3.190,20.00,1,0,4,2\nMerc 230,22.8,4,140.8,95,3.92,3.150,22.90,1,0,4,2\nMerc 280,19.2,6,167.6,123,3.92,3.440,18.30,1,0,4,4\nMerc 280C,17.8,6,167.6,123,3.92,3.440,18.90,1,0,4,4\nMerc 450SE,16.4,8,275.8,180,3.07,4.070,17.40,0,0,3,3\nMerc 450SL,17.3,8,275.8,180,3.07,3.730,17.60,0,0,3,3\nMerc 450SLC,15.2,8,275.8,180,3.07,3.780,18.00,0,0,3,3\nCadillac Fleetwood,10.4,8,472.0,205,2.93,5.250,17.98,0,0,3,4\nLincoln Continental,10.4,8,460.0,215,3.00,5.424,17.82,0,0,3,4\nChrysler Imperial,14.7,8,440.0,230,3.23,5.345,17.42,0,0,3,4\nFiat 128,32.4,4,78.7,66,4.08,2.200,19.47,1,1,4,1\nHonda Civic,30.4,4,75.7,52,4.93,1.615,18.52,1,1,4,2\nToyota Corolla,33.9,4,71.1,65,4.22,1.835,19.90,1,1,4,1\nToyota Corona,21.5,4,120.1,97,3.70,2.465,20.01,1,0,3,1\nDodge Challenger,15.5,8,318.0,150,2.76,3.520,16.87,0,0,3,2\nAMC Javelin,15.2,8,304.0,150,3.15,3.435,17.30,0,0,3,2\nCamaro Z28,13.3,8,350.0,245,3.73,3.840,15.41,0,0,3,4\nPontiac Firebird,19.2,8,400.0,175,3.08,3.845,17.05,0,0,3,2\nFiat X1-9,27.3,4,79.0,66,4.08,1.935,18.90,1,1,4,1\nPorsche 914-2,26.0,4,120.3,91,4.43,2.140,16.70,0,1,5,2\nLotus Europa,30.4,4,95.1,113,3.77,1.513,16.90,1,1,5,2\nFord Pantera L,15.8,8,351.0,264,4.22,3.170,14.50,0,1,5,4\nFerrari Dino,19.7,6,145.0,175,3.62,2.770,15.50,0,1,5,6\nMaserati Bora,15.0,8,301.0,335,3.54,3.570,14.60,0,1,5,8\nVolvo 142E,21.4,4,121.0,109,4.11,2.780,18.60,1,1,4,2"
    },
    "starter": "import pandas as pd\nimport numpy as np\ndf = pd.read_csv(\"mtcars.csv\")\n",
    "answer": "26.0",
    "solution": "import pandas as pd\ndf = pd.read_csv(\"mtcars.csv\")\nresult = df.groupby(['cyl', 'vs'])[['mpg']].median()\nprint(result)\nprint(result.max())"
  },
  {
    "id": "basic-t1-32",
    "category": "기본 강의",
    "type": "1유형",
    "num": "32",
    "fileLabel": "data/q32.csv",
    "title": "[작업형 1유형] 그룹별 평균으로 결측치 대체 후 평균",
    "desc": "근속연수 변수의 결측치를 각 부서별 같은 평가등급의 평균 근속연수로 채우고, 근속연수의 평균을 구하시오. (단, 근속연수의 결측치, 평균값은 소수점을 버리고 정수로 채우시오)",
    "dataInfo": "- 부서(marketing, it), 평가등급(A, B, C), 근속연수 컬럼을 가진 DataFrame",
    "starter": "import pandas as pd\nimport numpy as np\n\ndf = pd.read_csv(\"data/q32.csv\")\n",
    "answer": "10",
    "solution": "import pandas as pd\nimport numpy as np\n\ndf = pd.read_csv(\"data/q32.csv\")\n\ndf2 = df.copy()\ndf2['근속연수'] = df2['근속연수'].fillna(df.groupby(['부서', '평가등급'])['근속연수'].transform('mean'))\ndf2['근속연수2'] = df2['근속연수'].astype(int)  # 소수점 버림\nresult = df2['근속연수2'].mean()\nprint(int(result))",
    "setupPy": "import os\nimport pandas as pd\nos.makedirs(\"data\", exist_ok=True)\n_df = pd.DataFrame({\n    \"부서\": [\"marketing\"] * 9 + [\"it\"] * 9,\n    \"평가등급\": [\"A\", \"A\", \"A\", \"B\", \"B\", \"B\", \"C\", \"C\", \"C\",\n                 \"A\", \"A\", \"A\", \"B\", \"B\", \"B\", \"C\", \"C\", \"C\"],\n    \"근속연수\": [9, None, 12, 14, None, 17, 19, None, 22,\n                 2, None, 5, 5, None, 8, 8, None, 10]\n})\n_df.to_csv(\"data/q32.csv\", index=False)\n"
  },
  {
    "id": "basic-t1-33",
    "category": "기본 강의",
    "type": "1유형",
    "num": "33",
    "fileLabel": "data/q33.csv",
    "title": "[작업형 1유형] 그룹별 중앙값으로 결측치 대체",
    "desc": "제품가격(price) 변수의 결측치를 마트(mart)별 같은 제품(product)의 중앙값으로 채우고 제품가격(price)의 중앙값을 구하시오. (단, 정답은 소수점 둘째자리에서 반올림하시오)",
    "dataInfo": "- mart(A, B), product(tv, ac, wm), price 컬럼을 가진 DataFrame",
    "starter": "import pandas as pd\nimport numpy as np\n\ndf = pd.read_csv(\"data/q33.csv\")\n",
    "answer": "455.0",
    "solution": "import pandas as pd\nimport numpy as np\n\ndf = pd.read_csv(\"data/q33.csv\")\n\ndf2 = df.copy()\ndf2['price'] = df2['price'].fillna(df.groupby(['mart', 'product'])['price'].transform('median'))\nprint(round(df2['price'].median(), 1))",
    "setupPy": "import os\nimport pandas as pd\nos.makedirs(\"data\", exist_ok=True)\n_df = pd.DataFrame({\n    \"mart\": [\"A\"] * 9 + [\"B\"] * 9,\n    \"product\": [\"tv\", \"tv\", \"tv\", \"ac\", \"ac\", \"ac\", \"wm\", \"wm\", \"wm\"] * 2,\n    \"price\": [120, None, 130, 450, None, 470, 900, None, 950,\n              125, None, 135, 440, None, 460, 910, None, 940]\n})\n_df.to_csv(\"data/q33.csv\", index=False)\n"
  },
  {
    "id": "basic-t1-34",
    "category": "기본 강의",
    "type": "1유형",
    "num": "34",
    "fileLabel": "mtcars.csv",
    "title": "[작업형 1유형] pivot_table 그룹 평균",
    "desc": "pivot_table 함수를 활용해서 vs값이 0, am값이 0, gear값이 3인 그룹의 mpg 평균값을 구하시오. (소수점 첫째자리 반올림 시 15.1)",
    "dataInfo": "- mtcars.csv (32개 자동차 모델 데이터)<br>- 주요 컬럼: car, mpg(연비), cyl(실린더), disp(배기량), hp(마력), drat, wt(무게), qsec, vs, am, gear, carb",
    "files": {
      "mtcars.csv": "car,mpg,cyl,disp,hp,drat,wt,qsec,vs,am,gear,carb\nMazda RX4,21.0,6,160.0,110,3.90,2.620,16.46,0,1,4,4\nMazda RX4 Wag,21.0,6,160.0,110,3.90,2.875,17.02,0,1,4,4\nDatsun 710,22.8,4,108.0,93,3.85,2.320,18.61,1,1,4,1\nHornet 4 Drive,21.4,6,258.0,110,3.08,3.215,19.44,1,0,3,1\nHornet Sportabout,18.7,8,360.0,175,3.15,3.440,17.02,0,0,3,2\nValiant,18.1,6,225.0,105,2.76,3.460,20.22,1,0,3,1\nDuster 360,14.3,8,360.0,245,3.21,3.570,15.84,0,0,3,4\nMerc 240D,24.4,4,146.7,62,3.69,3.190,20.00,1,0,4,2\nMerc 230,22.8,4,140.8,95,3.92,3.150,22.90,1,0,4,2\nMerc 280,19.2,6,167.6,123,3.92,3.440,18.30,1,0,4,4\nMerc 280C,17.8,6,167.6,123,3.92,3.440,18.90,1,0,4,4\nMerc 450SE,16.4,8,275.8,180,3.07,4.070,17.40,0,0,3,3\nMerc 450SL,17.3,8,275.8,180,3.07,3.730,17.60,0,0,3,3\nMerc 450SLC,15.2,8,275.8,180,3.07,3.780,18.00,0,0,3,3\nCadillac Fleetwood,10.4,8,472.0,205,2.93,5.250,17.98,0,0,3,4\nLincoln Continental,10.4,8,460.0,215,3.00,5.424,17.82,0,0,3,4\nChrysler Imperial,14.7,8,440.0,230,3.23,5.345,17.42,0,0,3,4\nFiat 128,32.4,4,78.7,66,4.08,2.200,19.47,1,1,4,1\nHonda Civic,30.4,4,75.7,52,4.93,1.615,18.52,1,1,4,2\nToyota Corolla,33.9,4,71.1,65,4.22,1.835,19.90,1,1,4,1\nToyota Corona,21.5,4,120.1,97,3.70,2.465,20.01,1,0,3,1\nDodge Challenger,15.5,8,318.0,150,2.76,3.520,16.87,0,0,3,2\nAMC Javelin,15.2,8,304.0,150,3.15,3.435,17.30,0,0,3,2\nCamaro Z28,13.3,8,350.0,245,3.73,3.840,15.41,0,0,3,4\nPontiac Firebird,19.2,8,400.0,175,3.08,3.845,17.05,0,0,3,2\nFiat X1-9,27.3,4,79.0,66,4.08,1.935,18.90,1,1,4,1\nPorsche 914-2,26.0,4,120.3,91,4.43,2.140,16.70,0,1,5,2\nLotus Europa,30.4,4,95.1,113,3.77,1.513,16.90,1,1,5,2\nFord Pantera L,15.8,8,351.0,264,4.22,3.170,14.50,0,1,5,4\nFerrari Dino,19.7,6,145.0,175,3.62,2.770,15.50,0,1,5,6\nMaserati Bora,15.0,8,301.0,335,3.54,3.570,14.60,0,1,5,8\nVolvo 142E,21.4,4,121.0,109,4.11,2.780,18.60,1,1,4,2"
    },
    "starter": "import pandas as pd\nimport numpy as np\ndf = pd.read_csv(\"mtcars.csv\")\n",
    "answer": "15.1",
    "answers": [
      "15.1",
      "15.05",
      "15.0"
    ],
    "solution": "import pandas as pd\ndf = pd.read_csv(\"mtcars.csv\")\nresult = pd.pivot_table(df,\n                        index=['vs', 'am', 'gear'],\n                        values='mpg',\n                        aggfunc='mean')\nprint(result)\n# 정답 : 15.1 (pivot_table 출력값: 15.05)"
  },
  {
    "id": "basic-t1-35",
    "category": "기본 강의",
    "type": "1유형",
    "num": "35",
    "fileLabel": "mtcars.csv",
    "title": "[작업형 1유형] pivot_table 그룹별 데이터 수 차이",
    "desc": "pivot_table 함수를 활용해서 vs값이 0, am값이 0, gear값이 3인 그룹의 데이터 수와 vs값이 1, am값이 0, gear값이 4인 그룹의 데이터 수의 차이를 절대값으로 구하시오.",
    "dataInfo": "- mtcars.csv (32개 자동차 모델 데이터)<br>- 주요 컬럼: car, mpg(연비), cyl(실린더), disp(배기량), hp(마력), drat, wt(무게), qsec, vs, am, gear, carb",
    "files": {
      "mtcars.csv": "car,mpg,cyl,disp,hp,drat,wt,qsec,vs,am,gear,carb\nMazda RX4,21.0,6,160.0,110,3.90,2.620,16.46,0,1,4,4\nMazda RX4 Wag,21.0,6,160.0,110,3.90,2.875,17.02,0,1,4,4\nDatsun 710,22.8,4,108.0,93,3.85,2.320,18.61,1,1,4,1\nHornet 4 Drive,21.4,6,258.0,110,3.08,3.215,19.44,1,0,3,1\nHornet Sportabout,18.7,8,360.0,175,3.15,3.440,17.02,0,0,3,2\nValiant,18.1,6,225.0,105,2.76,3.460,20.22,1,0,3,1\nDuster 360,14.3,8,360.0,245,3.21,3.570,15.84,0,0,3,4\nMerc 240D,24.4,4,146.7,62,3.69,3.190,20.00,1,0,4,2\nMerc 230,22.8,4,140.8,95,3.92,3.150,22.90,1,0,4,2\nMerc 280,19.2,6,167.6,123,3.92,3.440,18.30,1,0,4,4\nMerc 280C,17.8,6,167.6,123,3.92,3.440,18.90,1,0,4,4\nMerc 450SE,16.4,8,275.8,180,3.07,4.070,17.40,0,0,3,3\nMerc 450SL,17.3,8,275.8,180,3.07,3.730,17.60,0,0,3,3\nMerc 450SLC,15.2,8,275.8,180,3.07,3.780,18.00,0,0,3,3\nCadillac Fleetwood,10.4,8,472.0,205,2.93,5.250,17.98,0,0,3,4\nLincoln Continental,10.4,8,460.0,215,3.00,5.424,17.82,0,0,3,4\nChrysler Imperial,14.7,8,440.0,230,3.23,5.345,17.42,0,0,3,4\nFiat 128,32.4,4,78.7,66,4.08,2.200,19.47,1,1,4,1\nHonda Civic,30.4,4,75.7,52,4.93,1.615,18.52,1,1,4,2\nToyota Corolla,33.9,4,71.1,65,4.22,1.835,19.90,1,1,4,1\nToyota Corona,21.5,4,120.1,97,3.70,2.465,20.01,1,0,3,1\nDodge Challenger,15.5,8,318.0,150,2.76,3.520,16.87,0,0,3,2\nAMC Javelin,15.2,8,304.0,150,3.15,3.435,17.30,0,0,3,2\nCamaro Z28,13.3,8,350.0,245,3.73,3.840,15.41,0,0,3,4\nPontiac Firebird,19.2,8,400.0,175,3.08,3.845,17.05,0,0,3,2\nFiat X1-9,27.3,4,79.0,66,4.08,1.935,18.90,1,1,4,1\nPorsche 914-2,26.0,4,120.3,91,4.43,2.140,16.70,0,1,5,2\nLotus Europa,30.4,4,95.1,113,3.77,1.513,16.90,1,1,5,2\nFord Pantera L,15.8,8,351.0,264,4.22,3.170,14.50,0,1,5,4\nFerrari Dino,19.7,6,145.0,175,3.62,2.770,15.50,0,1,5,6\nMaserati Bora,15.0,8,301.0,335,3.54,3.570,14.60,0,1,5,8\nVolvo 142E,21.4,4,121.0,109,4.11,2.780,18.60,1,1,4,2"
    },
    "starter": "import pandas as pd\nimport numpy as np\ndf = pd.read_csv(\"mtcars.csv\")\n",
    "answer": "8",
    "solution": "import pandas as pd\ndf = pd.read_csv(\"mtcars.csv\")\nresult = pd.pivot_table(df,\n                        index=['vs', 'am', 'gear'],\n                        values='mpg',\n                        aggfunc='count')\nresult = result.reset_index()\nprint(result)\nc1 = result[(result['vs']==0)&(result['am']==0)&(result['gear']==3)]['mpg'].iloc[0]\nc2 = result[(result['vs']==1)&(result['am']==0)&(result['gear']==4)]['mpg'].iloc[0]\nprint(abs(c1 - c2))"
  },
  {
    "id": "basic-t1-36",
    "category": "기본 강의",
    "type": "1유형",
    "num": "36",
    "fileLabel": "data/q36.csv",
    "title": "[작업형 1유형] 매출 총합이 가장 큰 지역",
    "desc": "다음은 지역별 제품의 판매 관련 데이터이다. 매출(price*quantity)의 총합이 가장 큰 지역은 어디인가?",
    "dataInfo": "- region(north, south, east, west), product, price, quantity 컬럼을 가진 DataFrame",
    "starter": "import pandas as pd\nimport numpy as np\n\ndf = pd.read_csv(\"data/q36.csv\")\n",
    "answer": "east",
    "solution": "import pandas as pd\nimport numpy as np\n\ndf = pd.read_csv(\"data/q36.csv\")\n\ndf['sales'] = df['price'] * df['quantity']\ntable = pd.pivot_table(df, index='region', values='sales', aggfunc='sum')\nprint(table)\nprint(table['sales'].idxmax())",
    "setupPy": "import os\nimport pandas as pd\nos.makedirs(\"data\", exist_ok=True)\n_df = pd.DataFrame({\n    'region': ['north', 'south', 'east', 'west', 'north', 'south', 'east', 'west'],\n    'product': ['a', 'a', 'b', 'b', 'c', 'c', 'a', 'a'],\n    'price': [100, 150, 200, 130, 160, 120, 90, 110],\n    'quantity': [10, 15, 20, 13, 16, 12, 9, 11]\n})\n_df.to_csv(\"data/q36.csv\", index=False)\n"
  },
  {
    "id": "basic-t1-37",
    "category": "기본 강의",
    "type": "1유형",
    "num": "37",
    "fileLabel": "mtcars.csv",
    "title": "[작업형 1유형] 범주화 후 그룹별 표준편차 차이",
    "desc": "mpg 값이 25이상이면 high, 15이상 25미만이면 medium, 15미만이면 low로 범주화하고 mpg값이 high인 그룹과 low인 그룹의 disp 표준편차의 차이를 절대값으로 구하시오. (소수점 첫째자리까지 반올림)",
    "dataInfo": "- mtcars.csv (32개 자동차 모델 데이터)<br>- 주요 컬럼: car, mpg(연비), cyl(실린더), disp(배기량), hp(마력), drat, wt(무게), qsec, vs, am, gear, carb",
    "files": {
      "mtcars.csv": "car,mpg,cyl,disp,hp,drat,wt,qsec,vs,am,gear,carb\nMazda RX4,21.0,6,160.0,110,3.90,2.620,16.46,0,1,4,4\nMazda RX4 Wag,21.0,6,160.0,110,3.90,2.875,17.02,0,1,4,4\nDatsun 710,22.8,4,108.0,93,3.85,2.320,18.61,1,1,4,1\nHornet 4 Drive,21.4,6,258.0,110,3.08,3.215,19.44,1,0,3,1\nHornet Sportabout,18.7,8,360.0,175,3.15,3.440,17.02,0,0,3,2\nValiant,18.1,6,225.0,105,2.76,3.460,20.22,1,0,3,1\nDuster 360,14.3,8,360.0,245,3.21,3.570,15.84,0,0,3,4\nMerc 240D,24.4,4,146.7,62,3.69,3.190,20.00,1,0,4,2\nMerc 230,22.8,4,140.8,95,3.92,3.150,22.90,1,0,4,2\nMerc 280,19.2,6,167.6,123,3.92,3.440,18.30,1,0,4,4\nMerc 280C,17.8,6,167.6,123,3.92,3.440,18.90,1,0,4,4\nMerc 450SE,16.4,8,275.8,180,3.07,4.070,17.40,0,0,3,3\nMerc 450SL,17.3,8,275.8,180,3.07,3.730,17.60,0,0,3,3\nMerc 450SLC,15.2,8,275.8,180,3.07,3.780,18.00,0,0,3,3\nCadillac Fleetwood,10.4,8,472.0,205,2.93,5.250,17.98,0,0,3,4\nLincoln Continental,10.4,8,460.0,215,3.00,5.424,17.82,0,0,3,4\nChrysler Imperial,14.7,8,440.0,230,3.23,5.345,17.42,0,0,3,4\nFiat 128,32.4,4,78.7,66,4.08,2.200,19.47,1,1,4,1\nHonda Civic,30.4,4,75.7,52,4.93,1.615,18.52,1,1,4,2\nToyota Corolla,33.9,4,71.1,65,4.22,1.835,19.90,1,1,4,1\nToyota Corona,21.5,4,120.1,97,3.70,2.465,20.01,1,0,3,1\nDodge Challenger,15.5,8,318.0,150,2.76,3.520,16.87,0,0,3,2\nAMC Javelin,15.2,8,304.0,150,3.15,3.435,17.30,0,0,3,2\nCamaro Z28,13.3,8,350.0,245,3.73,3.840,15.41,0,0,3,4\nPontiac Firebird,19.2,8,400.0,175,3.08,3.845,17.05,0,0,3,2\nFiat X1-9,27.3,4,79.0,66,4.08,1.935,18.90,1,1,4,1\nPorsche 914-2,26.0,4,120.3,91,4.43,2.140,16.70,0,1,5,2\nLotus Europa,30.4,4,95.1,113,3.77,1.513,16.90,1,1,5,2\nFord Pantera L,15.8,8,351.0,264,4.22,3.170,14.50,0,1,5,4\nFerrari Dino,19.7,6,145.0,175,3.62,2.770,15.50,0,1,5,6\nMaserati Bora,15.0,8,301.0,335,3.54,3.570,14.60,0,1,5,8\nVolvo 142E,21.4,4,121.0,109,4.11,2.780,18.60,1,1,4,2"
    },
    "starter": "import pandas as pd\nimport numpy as np\ndf = pd.read_csv(\"mtcars.csv\")\n",
    "answer": "38.9",
    "solution": "import pandas as pd\nimport numpy as np\ndf = pd.read_csv(\"mtcars.csv\")\ndf['mpg_level'] = df['mpg'].apply(lambda x: 'high' if x >= 25 else 'medium' if x >= 15 else 'low')\ndf1 = df[df['mpg_level'] == 'high']\ndf2 = df[df['mpg_level'] == 'low']\nresult3 = abs(df1['disp'].std() - df2['disp'].std())\nprint(round(result3, 1))"
  },
  {
    "id": "basic-t1-38",
    "category": "기본 강의",
    "type": "1유형",
    "num": "38",
    "fileLabel": "data/q38.csv",
    "title": "[작업형 1유형] 선택과목 점수가 가장 큰 학생ID",
    "desc": "다음은 학생별(학생ID) 선택과목의 점수, 과목별 강의실 정보에 대한 데이터다. 학생별 선택과목의 과목점수가 가장 큰 학생의 학생ID를 구하시오.",
    "dataInfo": "- 학생ID, 선택과목, 과목별 점수 및 강의실 컬럼을 가진 DataFrame",
    "starter": "import pandas as pd\nimport numpy as np\n\ndf = pd.read_csv(\"data/q38.csv\")\n",
    "answer": "204",
    "solution": "import pandas as pd\nimport numpy as np\n\ndf = pd.read_csv(\"data/q38.csv\")\n\nscore = [df.loc[i, df.loc[i, '선택과목'] + '_점수'] for i in range(len(df))]\ndf['score'] = score\nprint(df.loc[df['score'].idxmax(), '학생ID'])",
    "setupPy": "import os\nimport pandas as pd\nos.makedirs(\"data\", exist_ok=True)\n_df = pd.DataFrame({\n    '학생ID': [201, 202, 203, 204, 205],\n    '선택과목': ['수학', '영어', '과학', '수학', '영어'],\n    '수학_점수': [88, 92, 85, 91, 87],\n    '영어_점수': [78, 81, 79, 75, 83],\n    '과학_점수': [89, 85, 90, 88, 84],\n    '수학_강의실': ['101호'] * 5,\n    '영어_강의실': ['102호'] * 5,\n    '과학_강의실': ['103호'] * 5\n})\n_df.to_csv(\"data/q38.csv\", index=False)\n"
  },
  {
    "id": "basic-t1-39",
    "category": "기본 강의",
    "type": "1유형",
    "num": "39",
    "fileLabel": "data/q39.csv",
    "title": "[작업형 1유형] 선택과목 강의실 번호 합계",
    "desc": "다음은 학생별(학생ID) 선택과목의 점수, 과목별 강의실 정보에 대한 데이터다. 학생별 선택과목의 강의실 번호를 구하고 강의실 번호 3자리를 모두 더한 값은 무엇인가?",
    "dataInfo": "- 학생ID, 선택과목, 과목별 점수 및 강의실 컬럼을 가진 DataFrame",
    "starter": "import pandas as pd\nimport numpy as np\n\ndf = pd.read_csv(\"data/q39.csv\")\n",
    "answer": "509",
    "solution": "import pandas as pd\nimport numpy as np\n\ndf = pd.read_csv(\"data/q39.csv\")\n\nroom = [df.loc[i, df.loc[i, '선택과목'] + '_강의실'] for i in range(len(df))]\ndf['room'] = room\ndf['room1'] = df['room'].str.replace('호', '').astype(int)\nprint(df['room1'].sum())",
    "setupPy": "import os\nimport pandas as pd\nos.makedirs(\"data\", exist_ok=True)\n_df = pd.DataFrame({\n    '학생ID': [201, 202, 203, 204, 205],\n    '선택과목': ['수학', '영어', '과학', '수학', '영어'],\n    '수학_점수': [88, 92, 85, 91, 87],\n    '영어_점수': [78, 81, 79, 75, 83],\n    '과학_점수': [89, 85, 90, 88, 84],\n    '수학_강의실': ['101호'] * 5,\n    '영어_강의실': ['102호'] * 5,\n    '과학_강의실': ['103호'] * 5\n})\n_df.to_csv(\"data/q39.csv\", index=False)\n"
  },
  {
    "id": "basic-t1-40",
    "category": "기본 강의",
    "type": "1유형",
    "num": "40",
    "fileLabel": "data/q40.csv",
    "title": "[작업형 1유형] 학점당 평균 점수가 가장 높은 학생ID",
    "desc": "학점당 평균 점수가 가장 높은 학생의 학생ID를 구하시오. (학점당 평균 점수는 가중점수의 총합을 전체 학점수로 나눈 값이며, 가중점수는 과목별 점수 × 과목별 학점수로 계산한다.)",
    "dataInfo": "- 학생ID, 과목별 점수(수학, 영어, 과학), 과목별 학점수(3, 2, 1) 컬럼을 가진 DataFrame",
    "starter": "import pandas as pd\nimport numpy as np\n\ndf = pd.read_csv(\"data/q40.csv\")\n",
    "answer": "202",
    "solution": "import pandas as pd\nimport numpy as np\n\ndf = pd.read_csv(\"data/q40.csv\")\n\nsubjects = ['수학', '영어', '과학']\nfor i in subjects:\n    df[f'{i}_가중점수'] = df[f'{i}_점수'] * df[f'{i}_학점수']\n\ndf['total'] = df.loc[:, '수학_가중점수':'과학_가중점수'].sum(axis=1)\ndf['전체학점수'] = df.loc[:, '수학_학점수':'과학_학점수'].sum(axis=1)\ndf['학점당평균'] = df['total'] / df['전체학점수']\n\nresult = df.loc[df['학점당평균'].idxmax(), '학생ID']\nprint(result)",
    "setupPy": "import os\nimport pandas as pd\nos.makedirs(\"data\", exist_ok=True)\n_df = pd.DataFrame({\n    '학생ID': [201, 202, 203, 204, 205],\n    '수학_점수': [88, 92, 85, 91, 87],\n    '영어_점수': [78, 81, 79, 75, 83],\n    '과학_점수': [89, 85, 90, 88, 84]\n})\n_df['수학_학점수'] = 3\n_df['영어_학점수'] = 2\n_df['과학_학점수'] = 1\n_df.to_csv(\"data/q40.csv\", index=False)\n"
  },
  {
    "id": "basic-t1-41",
    "category": "기본 강의",
    "type": "1유형",
    "num": "41",
    "fileLabel": "data/q41.csv",
    "title": "[작업형 1유형] 지역별 성별 판매수 차이가 큰 지역",
    "desc": "지역별 성별에 따른 총 판매수를 구하고, 성별간 총 판매수 차이가 큰 지역의 지역명을 구하시오. (단, 총 판매수는 product1과 product2를 더한 값이다)",
    "dataInfo": "- region(a~e), gender(1, 2), product1, product2 컬럼을 가진 DataFrame",
    "starter": "import pandas as pd\nimport numpy as np\n\ndf = pd.read_csv(\"data/q41.csv\")\n",
    "answer": "b",
    "solution": "import pandas as pd\nimport numpy as np\n\ndf = pd.read_csv(\"data/q41.csv\")\n\ndf2 = df.copy()\ndf2['total'] = df2['product1'] + df2['product2']\npivot1 = pd.pivot_table(df2, index='region', columns='gender', values='total', aggfunc='sum')\npivot1.columns = ['1', '2']\npivot1['차이'] = abs(pivot1['1'] - pivot1['2'])\nprint(pivot1['차이'].idxmax())",
    "setupPy": "import os\nimport pandas as pd\nos.makedirs(\"data\", exist_ok=True)\n_data = {\n    'region': ['a']*4 + ['b']*4 + ['c']*4 + ['d']*4 + ['e']*4,\n    'gender': [1, 2, 1, 2, 2, 1, 2, 1, 1, 1, 2, 2, 2, 1, 1, 2, 1, 2, 2, 1],\n    'product1': [\n        1000, 2000, 2500, 3000,\n        4000, 120, 250, 350,\n        5000, 6000, 5500, 5800,\n        7000, 7200, 7100, 7300,\n        8000, 8200, 8100, 8300\n    ],\n    'product2': [\n        3000, 1500, 1500, 2000,\n        3500, 350, 290, 1000,\n        4000, 4500, 4200, 4300,\n        6500, 6700, 6600, 6800,\n        7500, 7700, 7600, 7800\n    ]\n}\npd.DataFrame(_data).to_csv(\"data/q41.csv\", index=False)\n"
  },
  {
    "id": "basic-t1-42",
    "category": "기본 강의",
    "type": "1유형",
    "num": "42",
    "fileLabel": "data/q42.csv",
    "title": "[작업형 1유형] 그룹별 결측치 대체 후 제품간 판매수 차이",
    "desc": "product1 변수의 결측치를 각 region별 같은 성별의 평균 값으로 채우고, 지역별 product1과 product2 판매수의 차이가 가장 큰 지역을 찾으시오.",
    "dataInfo": "- region(a~e), gender(1, 2), product1(결측 포함), product2 컬럼을 가진 DataFrame",
    "starter": "import pandas as pd\nimport numpy as np\n\ndf = pd.read_csv(\"data/q42.csv\")\n",
    "answer": "c",
    "solution": "import pandas as pd\nimport numpy as np\n\ndf = pd.read_csv(\"data/q42.csv\")\n\ndf2 = df.copy()\ndf2['product1'] = df2['product1'].fillna(df.groupby(['region', 'gender'])['product1'].transform('mean'))\npivot1 = pd.pivot_table(df2, index=['region'], values=['product1', 'product2'], aggfunc='sum')\npivot1['차이'] = abs(pivot1['product1'] - pivot1['product2'])\nprint(pivot1['차이'].idxmax())",
    "setupPy": "import os\nimport numpy as np\nimport pandas as pd\nos.makedirs(\"data\", exist_ok=True)\n_data = {\n    'region': ['a']*4 + ['b']*4 + ['c']*4 + ['d']*4 + ['e']*4,\n    'gender': [1, 2, 1, 2, 2, 1, 2, 1, 1, 1, 2, 2, 2, 1, 1, 2, 1, 2, 2, 1],\n    'product1': [\n        1000, 2000, 2500, 3000,\n        4000, 120, 250, 350,\n        5000, 6000, 5500, 5800,\n        7000, 7200, 7100, 7300,\n        8000, 8200, 8100, 8300\n    ],\n    'product2': [\n        3000, 1500, 1500, 2000,\n        3500, 350, 290, 1000,\n        4000, 4500, 4200, 4300,\n        6500, 6700, 6600, 6800,\n        7500, 7700, 7600, 7800\n    ]\n}\n_df = pd.DataFrame(_data)\nfor _r in ['a', 'b', 'c']:\n    _idx = _df[_df['region'] == _r].index[0]\n    _df.loc[_idx, 'product1'] = np.nan\n_df.to_csv(\"data/q42.csv\", index=False)\n"
  },
  {
    "id": "basic-t1-43",
    "category": "기본 강의",
    "type": "1유형",
    "num": "43",
    "fileLabel": "data/q43.csv",
    "title": "[작업형 1유형] 연도별 최대 판매율 과일의 판매수 합계",
    "desc": "각 연도별 최대 판매율(판매율 = sales/stock)을 가진 과일 종류를 찾아 연도별 해당 과일의 판매수(sales)를 모두 더하시오.",
    "dataInfo": "- year(2022~2024), type(sales, stock), apple, banana, orange, grape 컬럼을 가진 DataFrame",
    "starter": "import pandas as pd\nimport numpy as np\n\ndf = pd.read_csv(\"data/q43.csv\")\n",
    "answer": "236",
    "solution": "import pandas as pd\nimport numpy as np\n\ndf = pd.read_csv(\"data/q43.csv\")\n\ndf1 = df[df['type'] == 'sales']\ndf2 = df[df['type'] == 'stock']\nmerged_df = pd.merge(df1, df2, on='year')\n\nfruits = ['apple', 'banana', 'orange', 'grape']\nfor i in fruits:\n    merged_df[f'{i}_판매율'] = merged_df[f'{i}_x'] / merged_df[f'{i}_y']\n\nmerged_df['최대판매율과일'] = merged_df[[f'{i}_판매율' for i in fruits]].idxmax(axis=1).str.split('_').str.get(0)\nmerged_df['최종판매수'] = merged_df.apply(lambda x: x[f\"{x['최대판매율과일']}_x\"], axis=1)\nprint(merged_df['최종판매수'].sum())",
    "setupPy": "import os\nimport pandas as pd\nos.makedirs(\"data\", exist_ok=True)\n_df = pd.DataFrame({\n    'year': [2022, 2022, 2023, 2023, 2024, 2024],\n    'type': ['sales', 'stock'] * 3,\n    'apple': [50, 60, 45, 55, 40, 50],\n    'banana': [30, 35, 25, 30, 20, 25],\n    'orange': [70, 65, 80, 75, 90, 85],\n    'grape': [90, 85, 88, 83, 86, 81]\n})\n_df.to_csv(\"data/q43.csv\", index=False)\n"
  }
];
  window.PROBLEM_SETS.push(...items);
})();