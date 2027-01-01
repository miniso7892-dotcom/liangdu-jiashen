/* 猜年份：每天一题，全世界同一题。给一张隐去年份、大事、人物和城市的地图，拖尺猜是哪一年；猜完，地图从所猜的一年走到实际的一年，再说从哪里能看出来。
   题表 T 由 _制作/互动_1228/题表/ 里的程序选出：每题前后十年以外，画面里的疆域都另是一样。一题四个数：年（自 1571 起数）、经、纬、短边一半所占的度数。改过疆域资料以后要重跑一遍核对。
   界面文字由 Codex Astra 执笔，四种语言都在下面 W 里，不经译文表。成绩只存在本机。对外：MJ.cai.open() */
(() => {
'use strict';
const M = window.MJ, H = M.hd, $ = M.$, B = document.body, clamp = M.clamp, Y0 = 1571, Y1 = 1722, KEY = 'mjsh-1722-cai', AT = .625 /* 画的是那一年八月 */;
const T = '74 109.3 32.3 18.13|19 5.1 51.4 2.59|88 31.4 52.3 14.09|7 137.9 35.6 2.62|105 113.1 34.5 24.63|78 -5.2 53.9 6.76|96 100.8 40 28.95|11 72.8 26.3 7.26|115 120.8 23.6 3.63|30 38.7 38.6 15.3|58 19 53.8 3.68|72 13.1 48.1 19.61|87 111.5 24.3 6.4|35 136 35.1 2.86|14 101.2 17.2 11.62|78 78 12.6 4.75|47 122.2 33.8 15.6|59 5.8 50.7 3.92|95 44.4 21.9 13.16|78 11.8 55.7 4.36|39 119.3 61.2 19.52|58 117.3 38.6 5.6|7 -42.5 -12.6 17.02|108 11.2 49.6 4.73|36 80.6 24.9 14.93|99 31.9 48.4 6.96|66 105.4 30.3 6.22|27 79.2 58.7 20.82|49 126.8 39.3 5.95|84 -7.9 53.2 3.1|96 108.4 32.3 16.91|111 19.3 46.2 5.92|6 111.3 2.6 15.3|61 -73.1 42.2 5.18|102 96.1 46.3 15.77|28 137.8 35.8 2.23|80 111.8 28.5 7|4 4.7 51.4 2.56|41 19.9 56.5 7.75|17 81.3 8 3.14|110 66.7 40.6 8.99|74 116.7 36.5 25.22|65 11 50.5 7.46|22 139.5 37.8 4.05|53 39.3 38 15.81|31 24.7 57.2 4.98|108 111.6 34 9.37|11 6.2 51 4.05|22 -4.6 11.8 11|77 106.8 17.5 5.66|86 119.8 32 13.96|64 19 54.1 3.9|21 7.5 49.8 13.56|9 135.1 34.7 3.02|112 -76.9 44.2 10.15|97 78.4 12.9 5.67|48 114.5 42.2 11.63|19 31.5 54.8 16.67|114 11.9 52.1 5.58|62 44.7 23.7 14.1|45 -75.8 38.8 3.87|7 77.4 24.2 12.62|116 117 29.6 7.27|71 -7.9 53.5 3.54|19 57.7 51.4 12.84|3 137.8 35.8 2.3|91 25 51.2 9.3|67 120.2 24.4 3.81|32 53.3 34.5 13.42|57 4.6 51.9 3.07|104 103.9 14.8 11.23|16 137.7 35.9 4.65|69 -44.9 -13.8 13.96|57 122.3 42.6 6.48|29 97.1 41.9 29.71|88 10.9 49.5 8.6|48 24.7 57.8 5.35|97 116.2 38.9 24.03|66 77.4 17.1 6.8|82 14.9 49.8 19.61|15 106 16.4 5.71|55 79.9 61.1 19.22|73 105.9 29.5 6.64|2 -63.9 -20.5 26.02|33 128.5 39 6.11|50 15.1 48.8 4.45|79 110.3 30.9 16.69|13 80.3 7.9 3.29|34 35 53 16.82|4 120.9 13.4 6.43|106 121 32.2 15|63 5.6 50.4 3.89|115 93.2 47.3 13.08|26 139.2 37.3 4.01|43 38 38.6 14.5|78 18.3 53.7 4.05|87 103.5 28.2 8.12|3 6.5 47.7 15.5|116 78.2 13.5 4.79|35 121.5 60.1 18.24|50 117.7 38.5 5.85|63 12.5 56 3.69|23 3.4 46.9 7.67|90 -77.4 19.4 3.61|76 81.1 22.2 15.41|44 114.7 42.1 10.8|10 132.7 33.3 3.95|100 25.4 52 9.1|75 -7.8 53 3.24|116 114.5 35 23|7 45.5 40.6 4.54|103 100.9 38.5 32.91|80 98.5 19 8.35|17 137.4 35.3 2.3|112 12.7 43.4 6.81|63 114.8 34.8 9.91|90 26.1 57.5 4.55|49 125.3 51.1 11.63|14 5.4 51.5 2.89|60 53.9 31.6 11.67|95 120.7 24.1 3.82|109 103.3 15 11.5|4 135.5 34.7 2.55|16 35.6 55.8 8.31|87 16.8 50.1 19.33|72 100.6 39.2 10.42|96 81 8.4 3.28|16 66 41.2 9.8|56 -76.9 38.6 3.97|71 13.3 59.1 9.02|80 110.1 23.6 6.3|8 8 50.5 12.93|106 76.7 17.6 6.53|25 38.3 37.4 15.77|97 -72.3 42.5 5.01|70 118.2 61.4 18.22|107 111.4 29.8 7.16|56 15.8 49.2 4.99|23 31.2 52.1 16.93|3 88.6 24.8 6.01|111 85.2 57.4 20.91|89 105.1 29.7 6.01|28 -2.4 12 12.16|69 12.5 49.6 7.28|38 128.2 39.1 6.65|51 103.7 26.8 7.82|24 105.7 42.7 36.08|77 22.2 57.2 8.35|2 10.7 49.3 4.32|113 107.1 34.1 18.68|37 97.5 19 8.13|23 138 35.3 2.2|10 77.5 26.6 9.06|81 5 51.5 2.95|61 113.4 42.6 10.19|43 25.5 57.2 4.99|10 53.8 33.9 11.3|29 136.8 35.1 5.54|89 124.4 51.4 11.23|45 121 42.4 6.4|16 81.7 22 14.78|111 31.3 48.6 6.33|88 -8.1 52.8 3.7|69 118.9 38.5 22.13|9 106.4 16.2 6.82|32 60 50.1 13.43|86 80.2 7.9 2.79|21 -3.6 40.6 6.44|95 25.8 51.3 8.56|77 120.3 23.5 4.07|60 39.5 38 15.71|13 135.5 35.1 2.62|106 -79.6 44.6 10.08|75 14.4 49 4.77|85 14.5 61.2 9.62|53 111.1 24 5.6|17 63.1 34.6 8.95|2 140 37.7 4.29|87 101.7 16.8 10.31|58 3.8 47.7 7.56|105 109.3 31.2 15.57|34 45.5 41.4 5.05|13 33.8 53.5 14.65|63 -76.4 38.4 4.42|93 116.6 31.3 7.48|54 117.7 59.7 18.36|9 11.3 49.1 4.67|25 52.6 31.7 11.65|84 115.8 26 7.23|55 25.7 57.5 5.4|2 77.9 25.7 9.01|68 5 51.3 2.84|112 100.2 39.5 11.12|54 127.1 39.3 5.48|31 96.9 18.1 9.04|91 -72.1 42.5 5.5|67 95.3 47.6 14.45|82 -4.9 54.6 5.46|29 31.5 49.9 7.58|60 120.3 34.6 14.7|105 105.5 17.4 5.78|12 77.2 22.1 13.27|34 137.9 35.6 2.21|114 12.5 50.9 8.01|71 121.4 23.5 4.04|45 36 56.2 9.97|28 135.6 35 2.71|58 72.8 26.7 8.2|107 100.6 40.9 30.14|77 105.8 29.5 6.73|21 5.5 50.1 3.8|66 13.5 59.3 9.23|9 121.2 13.5 6.55|84 116.4 38 22.64|18 -37.5 -9 6.32|74 5.4 48.5 15.02|65 45.2 16 6.43|53 123.2 42.1 7.55|18 140.1 38 3.72|92 21.9 56.7 8.52|110 78 12.8 5.58|62 15 48.4 4.17|15 53.5 31.9 11.22|92 110.4 29.1 6.77|83 102.1 15.6 11.2|42 127.9 39.3 6.39|25 60.1 48.8 12.75|55 11.7 52.7 5.13|104 114.5 34.3 10.03|83 11.9 55.6 4.51|73 -55.5 4 6.98|12 137.9 35.8 2.46|92 98.8 17.4 8.01|114 116.1 26.1 6.92|80 -7.4 53.1 3.39|22 78.9 24.3 13.23|52 19.9 47 5.76|68 108.7 32 15.76|34 45.3 34.5 7.38|10 5.3 51.7 2.97|89 -77 45.5 8.26|70 39.5 12.8 6.55|98 125.5 50 10.24|5 137.3 35.4 4.88|83 103.3 26.9 8.1|26 45.4 40.8 4.84|70 7.4 50.5 14.15|101 -76.7 38.1 4.24|4 71.4 27.1 8.98|30 139.2 37.7 4.13|75 120.1 32.4 14.81|86 15.8 48.8 4.96|40 35.3 56 8.92|56 44.2 16.1 6.33|15 77.2 25.9 10.25|103 121.1 24.3 4.11|42 -38 -8 7.79|64 127.6 38.8 5.68|19 10.2 48.8 4.93|110 92.6 44.5 13.19|54 118 38 5.69|5 102.2 16.2 10.53|30 88.7 24.3 6.69|68 24.5 51.8 8.32|90 116.8 26.2 6.67|6 62.2 33.1 8.08|22 135.6 34.8 3.16|61 10.5 53.1 5.39|111 115.9 37.3 23.35|94 33 48.6 7.42|42 97.8 17.7 8.42|62 122.7 42.4 6.38|20 52.6 32.1 11.02|79 -3.5 40.1 7.24|11 137.4 35.4 4.65|64 126.2 51.2 11.62|51 -55.5 3.6 7.56|83 108.2 34.3 16.81|19 106.4 17.3 5.91|8 3.8 47 7.79|59 11.2 56.3 4.48|69 119.8 32.5 13.57|24 77.9 18.4 7.25|14 45.1 40.7 5.18|113 15.1 49.3 4.47|76 111.5 28.8 7.73|86 18.8 53.6 4.16|98 -77.2 44.7 8.41|62 4.6 51.9 2.88|8 44.1 35 7.99|52 106.1 29.2 6.71|93 125.1 -3.6 6.95|80 13.8 60.1 9.13|71 5.4 50.9 4.45|104 116.2 30.8 7.04|58 37.8 12.2 7.62|38 -72.7 41.8 5.11|91 114.8 44.1 10.79|69 44.2 15.1 5.46|22 10.2 52.3 5.59|107 98.1 18.8 8.84|50 20.6 56.4 7.37|59 113.5 35.9 8.62|14 90 23.8 6.66|88 -4.8 54.9 6.48|24 136.2 36 4.8|3 102 3 6.44|68 117 38.6 6.63|94 35.6 55.2 8.57|17 135.1 34.8 3.09|79 11.6 41.9 7.44|27 61.7 35 9.09|49 123.3 41.4 7.33|2 77.9 18.7 6.84|11 139.6 37.2 3.97|82 100.9 37.8 9.83|57 6.6 48.2 12.82|68 -38.1 -8.2 6.62|109 110.6 31.2 15.89|24 43.2 35.4 8.34|7 11.3 50.5 8.68|76 110.5 23.5 6.02|88 126.9 -3.9 7.12|21 72.4 26.1 7.78|103 112.3 28.4 6.79|70 3.7 46.5 7.46|46 -72.8 42.4 5.64|17 122.4 12.7 6.8|61 45.7 14.7 6.57|85 121.1 24 3.62|76 13.4 59 8.49|6 5.6 50.6 3.86|65 114.2 41.9 11.74|27 136.2 36.1 6.14|56 21.8 57.1 7.51|18 -3.2 54.1 6.71|76 104.3 26.8 7.68|63 40.3 11.9 7.66|85 21.2 46.8 6.74|109 105.4 29.4 6.6|26 67.4 40.8 8.57|85 10.2 52.7 4.64|5 106 17.2 6.42|93 99.8 37.9 9.3|29 77 18.8 6.97|20 137.6 35.7 5.19|53 -36.6 -9 7.75|82 121.6 32.2 13.79|67 15.1 49.3 4.92|12 42.9 35.5 7.45|51 112.4 29.3 6.78|84 23.5 52.1 8.43|60 12.3 49.9 7.26|6 139.1 37.1 4.53|70 122.2 41.5 7.51|20 79.1 25.5 8.65|83 8 50.8 15.63|109 109.9 23.9 6.37|13 97.8 17.5 7.54|74 -2.8 40.1 6.58|64 116.7 37.5 5.64|90 35.5 56.1 8.78|23 63.9 34.8 7.67|103 101.7 26.4 8.72|9 -4.4 53.7 6.58|20 135.7 35.6 6.66|78 117.5 35.1 21.14|18 3.1 47 6.38|87 117.4 30.9 7.81|59 43.2 35 7.49|73 11.6 43.2 7.3|106 118 26.3 7.79|89 31.1 49.6 6.49|5 10.3 52.1 4.73|67 112.8 34.7 8.42|85 106.1 29.2 6.36|8 136.9 37.2 6.61|84 12.2 51.2 7.93|73 112.4 43.1 11.27|107 101.9 38.7 9.14|71 -4.9 55.3 6.48|86 111.7 28.2 7.43|15 134.9 36.3 6.95|66 120.8 42.5 6.69|77 2.7 46.3 7.36|105 110.5 23.1 5.81|79 116 29.7 7.82|81 10.4 52 5.24|72 117.8 38.7 5.57|108 101.6 27.5 8.91|79 117.7 25.9 6.54|65 102.6 38.7 10.12|81 113.3 34.1 8.4|72 104.3 28.3 8.31|108 116.5 30.4 6.57|81 104.5 30.6 6.65|71 117.5 25.8 7.71|73 116 31.1 6.68|74 114.6 34 9.32|75 117.3 24.7 7.03|126 104.38 46.4 8|127 19.06 45.2 5.3|132 30.33 59.5 3.8|136 8.05 45.8 5.0|139 32.82 51.5 11.2|141 21.03 57.85 7.2|142 15.05 41.65 7|144 2.2 48.2 6.4|145 105.4 17.2 5.6|146 21.3 42.8 6.2|147 91.3 31.1 7.9|148 49.3 34.0 18.1|149 21.3 47.67 7.15|150 27.5 58.2 9.1|151 19.54 43.7 8.1'.split('|').map(s => s.split(' ').map(Number));
const W = {
  zh: {"no":"第{n}题","ask":"这是哪一年的地图？","how":"拖动标尺选择年份，只能猜一次","ok":"就猜这年","hint":"看提示","hintT":"当时{c}的{t}是{l}","hintR":"标尺上亮起的部分表示在位时间","hinted":"看过提示","you":"你猜的","real":"实际","off":"差{n}年","off1":"差1年","hit":"猜中了","clue":"地图上的线索","cb":"{y}年起，{c}已属{b}","ca":"{y}年，{c}才改属{b}","evs":"这一年的世界大事","nev":"前后一两年的大事","streak":"连猜{n}天","streak1":"已猜1天","avg":"平均差{n}年","last":"最近成绩","more":"随机练一题","prac":"练习，不计成绩","share":"分享成绩","go":"在地图上看这一年","close":"关闭","next":"今天已猜，明天有新题","today":"回到今天这题","foe":"分享这题的人差了{n}年","foe1":"分享这题的人差了1年","foe0":"分享这题的人猜中了","scan":"扫码猜同一题","aria":"选择年份","y":"{y}年"},
  en: {"no":"Quiz #{n}","ask":"What year does this map show?","how":"Drag the slider to choose a year. You get one guess.","ok":"Submit guess","hint":"Show hint","hintT":"{l} was {t} of {c}.","hintR":"The highlighted years on the slider show when they ruled.","hinted":"Hint used","you":"Your guess","real":"Actual year","off":"{n} years off","off1":"1 year off","hit":"Correct","clue":"Clues on the map","cb":"{c} has been shown under “{b}” since {y}.","ca":"{c} won’t be shown under “{b}” until {y}.","evs":"World events that year","nev":"Events in nearby years","streak":"{n}-day streak","streak1":"1-day streak","avg":"Off by {n} yr on average","last":"Recent results","more":"Random practice quiz","prac":"Practice (excluded from stats)","share":"Share results","go":"Explore this year","close":"Close","next":"You’ve played today. A new quiz arrives tomorrow.","today":"Today’s quiz","foe":"The person who shared this quiz was {n} years off.","foe1":"The person who shared this quiz was 1 year off.","foe0":"The person who shared this quiz guessed the exact year.","scan":"Scan to try the same quiz","aria":"Select a year","y":"{y}","p":{"北美":"North America","法西边界":"Border between France and Spain","美索不达米亚":"Mesopotamia","西高止山":"Western Ghats","瑞典丹麦边界":"Border between Sweden and Denmark","高加索":"Caucasus","阿富汗":"Afghanistan","五大湖":"Great Lakes","英吉利海峡":"English Channel","加勒比":"Caribbean","孟加拉湾":"Bay of Bengal","北海南部":"Southern North Sea","松花江口":"Mouth of the Songhua River","扎格罗斯山":"Zagros Mountains","波斯湾":"Persian Gulf","南印度":"South India","阿萨姆":"Assam","天山南路":"Southern Tian Shan Route","南太平洋":"South Pacific","阿拉伯":"Arabia"}},
  ja: {"no":"第{n}問","ask":"これは何年の地図ですか？","how":"スライダーを動かして年を選んでください。回答は1回だけです。","ok":"この年で回答","hint":"ヒントを見る","hintT":"当時、{c}の{t}は{l}でした。","hintR":"スライダーの明るく表示された範囲が在位期間です。","hinted":"ヒント使用","you":"あなたの回答","real":"正解","off":"{n}年差","off1":"1年差","hit":"正解","clue":"地図上の手がかり","cb":"{c}は{y}年からすでに{b}に属している。","ca":"{c}が{b}に属するのは{y}年になってからだ。","evs":"この年の世界の主な出来事","nev":"前後1、2年の主な出来事","streak":"連続回答 {n}日","streak1":"連続回答 1日","avg":"平均誤差 {n}年","last":"最近の成績","more":"ランダムな問題で練習","prac":"練習問題（成績には含まれません）","share":"結果を共有","go":"この年の地図を見る","close":"閉じる","next":"今日の問題には回答済みです。次の問題は明日です。","today":"今日の問題に戻る","foe":"この問題を共有した人の回答は正解と{n}年差でした。","foe1":"この問題を共有した人の回答は正解と1年差でした。","foe0":"この問題を共有した人は正解しました。","scan":"読み取って同じ問題に挑戦","aria":"年を選択","y":"{y}年","p":{"北美":"北アメリカ","法西边界":"フランスとスペインの国境","美索不达米亚":"メソポタミア","西高止山":"西ガーツ山脈","瑞典丹麦边界":"スウェーデンとデンマークの国境","高加索":"コーカサス","阿富汗":"アフガニスタン","五大湖":"五大湖","英吉利海峡":"イギリス海峡","加勒比":"カリブ海地域","孟加拉湾":"ベンガル湾","北海南部":"北海南部","松花江口":"松花江河口","扎格罗斯山":"ザグロス山脈","波斯湾":"ペルシャ湾","南印度":"南インド","阿萨姆":"アッサム","天山南路":"天山南路","南太平洋":"南太平洋","阿拉伯":"アラビア"}},
  ko: {"no":"문제 {n}","ask":"몇 년도 지도일까요?","how":"슬라이더를 움직여 연도를 선택하세요. 답은 한 번만 제출할 수 있습니다.","ok":"이 연도로 제출","hint":"힌트 보기","hintT":"당시 {c}의 {t} 자리에 있던 인물은 {l}입니다.","hintR":"슬라이더에서 밝게 표시된 구간이 재위 기간입니다.","hinted":"힌트 사용","you":"내 답","real":"정답","off":"{n}년 차이","off1":"1년 차이","hit":"정답입니다","clue":"지도 속 단서","cb":"{c} 지역은 {y}년부터 이미 {b} 소속이다.","ca":"{c} 지역은 {y}년이 되어서야 {b} 소속이 된다.","evs":"그해 세계 주요 사건","nev":"전후 1~2년의 주요 사건","streak":"연속 참여 {n}일","streak1":"연속 참여 1일","avg":"평균 오차 {n}년","last":"최근 기록","more":"무작위 문제로 연습하기","prac":"연습 문제 (기록에 반영되지 않음)","share":"결과 공유","go":"해당 연도 지도 보기","close":"닫기","next":"오늘의 문제는 이미 풀었습니다. 내일 새 문제가 나옵니다.","today":"오늘의 문제로 돌아가기","foe":"이 문제를 공유한 분의 답은 정답과 {n}년 차이가 났습니다.","foe1":"이 문제를 공유한 분의 답은 정답과 1년 차이가 났습니다.","foe0":"이 문제를 공유한 분은 정답을 맞혔습니다.","scan":"QR 코드를 스캔해 같은 문제 풀기","aria":"연도 선택","y":"{y}년","p":{"北美":"북아메리카","法西边界":"프랑스와 스페인 국경","美索不达米亚":"메소포타미아","西高止山":"서고츠산맥","瑞典丹麦边界":"스웨덴과 덴마크 국경","高加索":"캅카스","阿富汗":"아프가니스탄","五大湖":"오대호","英吉利海峡":"영국 해협","加勒比":"카리브해 지역","孟加拉湾":"벵골만","北海南部":"북해 남부","松花江口":"쑹화강 하구","扎格罗斯山":"자그로스산맥","波斯湾":"페르시아만","南印度":"남인도","阿萨姆":"아삼","天山南路":"천산남로","南太平洋":"남태평양","阿拉伯":"아라비아"}}
};
const tx = (k, o = {}) => { const l = M.lang(), s = ((W[l] || W.zh)[k] || W.zh[k]).replace(/\{(\w)\}/g, (_, c) => o[c]); return l === 'zh' ? M.han(s) : s; };
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }, btn = (c, x, f) => { const b = el('button', c, x); b.type = 'button'; b.onclick = f; return b; }, later = s => new Promise(r => setTimeout(r, s));
const offT = n => n === 0 ? tx('hit') : n === 1 ? tx('off1') : tx('off', { n }), noT = q => q.n ? tx('no', { n: q.n }) : tx('prac'), dOf = y => y + AT, one = v => String(Math.round(v * 10) / 10);

/* ---------- 题号与成绩 ---------- */
const today = () => { const d = new Date(); return Math.max(1, Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2026, 11, 28)) / 864e5) + 1); };
const quiz = (n, i = (n - 1) % T.length) => ({ n, i, y: Y0 + T[i][0], lo: T[i][1], la: T[i][2], r: T[i][3], hint: false, guess: 0, done: false });
/* 本机存着的：{ 题号: [所猜的年, 看过提示没有] }，逐项核过 */
const readLog = key => { const r = {}; try { const o = JSON.parse(localStorage.getItem(key) || '{}'); for (const k in o) { const v = o[k]; if (/^\d{1,6}$/.test(k) && Array.isArray(v) && Number.isInteger(v[0]) && v[0] >= Y0 && v[0] <= Y1) r[k] = [v[0], v[1] ? 1 : 0]; } } catch { /* 没有就从头记 */ } return r; };
const load=()=>{const r=readLog(KEY),old=readLog('mjsh-cai');
 for(const k in old)if(!r[k] && +k>0 && (+k-1)%400===(+k-1)%T.length)r[k]=old[k];
 return r;};
let log = load(); const save = () => { try { const k = Object.keys(log).map(Number).sort((a, b) => a - b); while (k.length > 800) delete log[k.shift()]; localStorage.setItem(KEY, JSON.stringify(log)); } catch { /* 存不下就只记在这一次 */ } };
const miss = n => Math.abs(log[n][0] - quiz(n).y), streak = n => { let k = 0; while (log[n - k]) k++; return k; }, all = () => Object.keys(log).map(Number).sort((a, b) => a - b), mean = () => { const l = all(); return l.reduce((s, n) => s + miss(n), 0) / l.length; };

/* ---------- 只留疆域、山河与国名：城市在 veil 一处收掉，其余由 H.hide 收 ---------- */
let bare = false; { const v = M.mode.veil; M.mode.veil = (a, b, name) => bare && !name || v(a, b, name); }
const HIDE = { year: 1, news: 1, people: 1, ships: 1, war: 1, music: 1, title: 1, ui: 1 };

/* ---------- 从资料里取：提示、线索、这一年的大事 ---------- */
/* 在画面上取样，得出各方所占多少。JX.at 答某处的界内由哪座城代表 */
function field(q) {
  const m = new Map(), c = Math.cos(q.la * Math.PI / 180), at = M.world.gl?.JX?.at; if (!at) return m; for (let i = 0; i < 44; i++) for (let j = 0; j < 30; j++) { const x = (i + .5) / 22 - 1, y = (j + .5) / 15 - 1, la = clamp(q.la - y * q.r * .92, -80, 82), [a, b] = M.proj(((q.lo + x * q.r * 1.25 / c + 540) % 360) - 180, la), r = at(a / 5, b / 5); if (r) m.set(r, (m.get(r) || 0) + 1 / 1320); } return m;
}
const nodeOf = c => c.n || c.fn, codeAt = (c, d) => { const n = nodeOf(c); if (n) return M.code(n, M.holderAt(n, M.pAt(d)), d); let o = '-'; for (const h of c.hist) if (d >= h[0]) o = h[1]; return o; }, back = l => { for (const c of l) if (nodeOf(c)) M.holderAt(nodeOf(c), M.P); };
/* 易手说成“属某国”：国家变了写国名；日本写到大名，神圣罗马帝国写到邦国；其余只是本国之内的改隶，不算 */
const land = k => /^PT\.u/.test(k) ? 'PTu' : k.split('.')[0], fief = k => /^JP\.z/.test(k) || k === 'JP.tenryo' || /^HR\.(?!kai)/.test(k), moved = (a, b) => /^EN\.(tud|eng|sco|ire|man)$/.test(b) || a === 'JP.zhashi' && b === 'JP.ztoyo' || a === 'JP.ztoku' && b === 'JP.tenryo' ? '' /* 不列颠诸国共主与内战平息、羽柴改姓丰臣、德川开府，都不能说成易手 */ : land(a) !== land(b) ? land(b) === 'PTu' ? '西葡共主' : land(b) === 'JP' ? M.world.who(b) : POWERS[land(b)]?.[0] || '' : a !== b && fief(b) ? M.world.who(b) : '';
const nameAt = (c, d) => { const n = nodeOf(c), k = codeAt(c, d); if (k === '-' || k === 'N') return ''; if (n) { const p = M.pAt(d); return M.holder(n, M.holderAt(n, p), p); } return M.world.who(k); }, cityT = c => M.tr(M.pname(c.label, c.name, c.lon, c.lat)), placeT = p => W[M.lang()]?.p?.[p] || M.tr(p) /* 译文表里没有的二十处地名写在 W 里 */;
/* 占地最多的几国里，在位年头不长不短的一位君主 */
const KNOWN = new Set('大明 大清 后金 英格兰 法兰西 西班牙 葡萄牙 日本 朝鲜 莫卧儿 奥斯曼 波斯 俄罗斯 瑞典 丹麦 波兰立陶宛 神圣罗马帝国 暹罗 缅甸 教皇国'.split(' '));
function lord(q) {
  const d = dOf(q.y), m = new Map(), F = field(q); for (const [c, w] of F) { const k = nameAt(c, d); if (k) { const v = m.get(k) || [0, codeAt(c, d)]; v[0] += w; m.set(k, v); } } back(F.keys()); let b = null, s = -1e9;
  for (const [k, [w, code]] of m) { const c = M.cards.find(k, code), l = c && CARDS[c]?.lord, i = l ? l.findLastIndex(v => d >= v[0]) : -1; if (i < 0 || !l[i][1] || M.tr(l[i][1]) === M.tr(c) || c === '波瓦坦' || l[i][1] === '空位') continue; const a = Math.max(Y0, Math.floor(l[i][0] + 1e-6)), z = Math.min(Y1, l[i + 1] ? Math.floor(l[i + 1][0] + 1e-6) : Y1), n = z - a, v = Math.min(w, .3) * 5 + (KNOWN.has(c) && w > .03 ? 1.6 : 0) - (/^(皇帝|大?汗|国王.*|执政|首领|君主|苏丹|沙阿|沙皇|教皇|大公|选侯|公爵)$/.test(CARDS[c].title || '君主') ? 0 : 1.5) - (n < 5 ? 5 : n < 8 ? 2.4 : 0) - Math.abs(Math.log(Math.max(1, n) / 20)); if (v > s) { s = v; b = { c, t: CARDS[c].title || '君主', l: l[i][1], a, z }; } } return b;
}
/* 画面里离这一年最近的两次易手：已经看得见的一处，还没有发生的一处 */
function clues(q) {
  const d0 = dOf(q.y), F = field(q), G = [new Map(), new Map()], c0 = Math.cos(q.la * Math.PI / 180), near = M.world.cities.filter(c => c.name && c.name !== '·' && !/\d$/.test(c.name) && c.rank <= 5 && Math.abs(c.lat - q.la) < q.r * .85 && Math.abs(((c.lon - q.lo + 540) % 360 - 180) * c0) < q.r * (M.VW < M.VH ? .86 : 1.15)), used = new Set();
  for (const c of near) { const rep = M.world.gl?.JX?.at(c.x, c.y), w = rep && F.get(rep) || 0; if (!w || nodeOf(rep) !== nodeOf(c) && rep.hist !== c.hist && codeAt(rep, d0) !== codeAt(c, d0)) continue; used.add(c);
    for (const s of [0, 1]) for (let k = 0, o = codeAt(c, d0); k < 60; k++) { const a = d0 + (s ? k : -k) * .25, b = d0 + (s ? k + 1 : -k - 1) * .25; if (b < 1571.2 || b > 1722.4) break; if (codeAt(c, b) === o) continue; let lo = Math.min(a, b), hi = Math.max(a, b); const h = codeAt(c, hi), was = s ? o : codeAt(c, lo); for (let i = 0; i < 9; i++) { const m = (lo + hi) / 2; codeAt(c, m) === h ? hi = m : lo = m; } if (PLACE.town(c.name, h, c.lon, c.lat)) break; const n = nodeOf(c) && 'MQSXW'.includes(h) ? nameAt(c, hi + .02) : moved(was, h); if (!n) { if (h === '-' || h === 'N') break; if (s) o = h; else o = was; continue; } const y = Math.floor(hi + 1e-3), key = y + n, g = G[s].get(key) || { y, n, w: 0, c, reps: new Set(), far: Math.abs(hi - d0) }; if (cityT(c) === M.tr(n)) break; if (!g.reps.has(rep)) { g.reps.add(rep); g.w += w; } if (c.rank < g.c.rank) g.c = c; G[s].set(key, g); break; } }
  back(used); const best = m => [...m.values()].filter(g => g.w > .006 && !(m === G[1] && g.y === q.y) /* 同一年稍后才变的，说了反而费解 */).sort((a, b) => Math.sqrt(Math.min(b.w, .3)) / (b.far + 3) - Math.sqrt(Math.min(a.w, .3)) / (a.far + 3))[0] || null; return G.map(best);
}
/* 同一年里各地的大事，先取要紧的、不同地区的 */
function deeds(y) {
  const pickd = (l, n) => { const o = [], z = {}; for (const c of [0, 1]) for (const p of [1, 0]) for (const e of l) if (o.length < n && !o.includes(e) && !!e.m >= !!p && (z[e.rg] || 0) <= c) { z[e.rg] = (z[e.rg] || 0) + 1; o.push(e); } return o; }, on = s => M.world.deeds.filter(e => Math.abs(Math.floor(e.d + 1e-6) - y) <= s); let l = pickd(on(0), 4), wide = false; if (l.length < 2) { l = pickd(on(2), 4); wide = true; } return { l: l.sort((a, b) => a.d - b.d), wide };
}

/* ---------- 页面 ---------- */
let U = null, Q = null, on = false, busy = false, prev = null, unhide = null, offs = [], turn = 0;
const small = () => M.VW < 760, few = () => small() || M.VH < 480 /* 屏幕小时，猜完也只标线索所说的两处，别的城市不排 */, X = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13"/></svg>';
function build() {
  const box = el('section'), net = el('div', 'net'), hd = el('div', 'tou'), no = el('p', 'no'), ask = el('h2'), tip = el('p', 'tip'), foe = el('p', 'foe'), x = btn('x', '', () => quit(false)), big = el('div', 'big'), res = el('aside', 'res'), bar = el('div', 'bar'), ru = el('div', 'ru'), yr = el('div', 'yr'), num = el('b'), lo = btn('st', '', () => step(-1)), hi = btn('st', '', () => step(1)), ac = el('div', 'ac'), rings = el('div', 'rings'), mu = el('div', 'mu');
  box.id = 'cai'; hd.id = 'cai-tou'; res.id = 'cai-res'; bar.id = 'cai-bar'; big.id = 'cai-big'; x.id = 'cai-x'; /* 国名让开这几处 */ M.ban.fix.push(hd.id, res.id, bar.id, big.id, x.id, 'cai-r0', 'cai-r1'); box.dataset.raw = ''; box.setAttribute('role', 'dialog'); x.innerHTML = X; lo.innerHTML = '<svg viewBox="0 0 16 16"><path d="M10 3L5 8l5 5"/></svg>'; hi.innerHTML = '<svg viewBox="0 0 16 16"><path d="M6 3l5 5-5 5"/></svg>'; lo.tabIndex = hi.tabIndex = -1; for (const b of [lo, hi]) b.setAttribute('aria-hidden', 'true'); hd.append(no, ask, tip, foe); yr.append(lo, num, hi); const sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), knob = el('div', 'knob'); knob.tabIndex = 0; knob.setAttribute('role', 'slider'); knob.setAttribute('aria-valuemin', Y0); knob.setAttribute('aria-valuemax', Y1); big.setAttribute('aria-hidden', 'true'); ru.append(sv, knob, yr); bar.append(ru, ac); box.append(net, rings, hd, big, res, bar, x, mu); $('stage').append(box);
  U = { box, net, hd, no, ask, tip, foe, x, big, res, bar, ru, yr, num, sv, knob, ac, rings, mu }; grab(net); const at = e => { const b = sv.getBoundingClientRect(); set(Math.round(Y0 + (e.clientX - b.left - PAD) / (b.width - PAD * 2) * (Y1 - Y0))); };
  ru.addEventListener('pointerdown', e => { if (Q.done || busy || e.button || e.target.closest('.st')) return; ru.setPointerCapture(e.pointerId); ru.held = true; knob.focus({ preventScroll: true }); /* 点大字就是选定所示的年份，挪开几像素才算拖 */ ru.x0 = e.target.closest('.yr') ? e.clientX : null; if (ru.x0 === null) at(e); else set(Q.guess || 1630); e.preventDefault(); }); ru.addEventListener('pointermove', e => { if (ru.held && (ru.x0 === null || Math.abs(e.clientX - ru.x0) > 5)) { ru.x0 = null; at(e); } }); for (const k of ['pointerup', 'pointercancel', 'lostpointercapture']) ru.addEventListener(k, () => { ru.held = false; });
}
const PAD = 14, xOf = y => PAD + (y - Y0) / (Y1 - Y0) * (U.w - PAD * 2);
/* 尺：每年一道细纹，逢十一道长纹。看过提示时，在位的一段发亮 */
function rule() {
  U.w = U.sv.clientWidth || 600; const h = U.sv.clientHeight, y0 = h - 26, nar = U.w < 560; let a = '', b = '', t = ''; for (let y = Y0; y <= Y1; y++) { const x = xOf(y).toFixed(1), ten = y % 10 === 0, five = y % 5 === 0; if (ten) b += `M${x} ${y0}V${y0 - 17}`; else if (!nar || five) a += `M${x} ${y0}V${y0 - (five ? 11 : 6.5)}`; if (ten && (!nar || y % 20 === 0)) t += `<text x="${x}" y="${h - 7}">${y}</text>`; }
  const l = Q.lord && Q.hint ? `<rect class="rg" x="${xOf(Q.lord.a)}" y="${y0 - 21}" width="${xOf(Q.lord.z) - xOf(Q.lord.a)}" height="21"/>` : ''; U.sv.setAttribute('viewBox', `0 0 ${U.w} ${h}`); U.sv.innerHTML = `${l}<path class="a" d="${a}"/><path class="b" d="${b}M${PAD} ${y0}H${U.w - PAD}"/>${t}<path class="go"/><g class="m1"><path d="M0 ${y0 + 1}V${y0 - 25}"/><circle cy="${y0 - 29}" r="4.500"/></g><g class="m2"><path d="M0 ${y0 + 1}V${y0 - 25}"/><circle cy="${y0 - 29}" r="5.500"/></g>`; U.y0 = y0; needle();
}
/* 指针、两点之间的连线与各自的小字 */
function needle(cur) {
  const q = Q, x = xOf(q.guess || 1630), s = U.sv, m1 = s.querySelector('.m1'), m2 = s.querySelector('.m2'), go = s.querySelector('.go'); m1.setAttribute('transform', `translate(${x})`); U.knob.style.transform = `translateX(${x}px)`; const d = cur ?? (q.done ? q.y : null); m2.style.display = go.style.display = d === null ? 'none' : ''; if (d !== null) { const x2 = xOf(d); m2.setAttribute('transform', `translate(${x2})`); go.setAttribute('d', `M${x} ${U.y0 - 29}H${x2}`); }
  U.num.textContent = q.guess || 1630; U.yr.classList.toggle('wei', !q.guess); const w = U.yr.offsetWidth / 2; U.yr.style.transform = `translateX(${clamp(x, w, U.w - w) - w}px)`; U.knob.setAttribute('aria-valuenow', q.guess || 1630); U.knob.setAttribute('aria-valuetext', tx('y', { y: q.guess || 1630 }));
}
/* 猜完以后，尺上两点各写一行；挨得太近时让开，猜中时只写一行 */
function ends() { for (const e of U.ru.querySelectorAll('.en')) e.remove(); if (!Q.done) return; const l = Q.guess === Q.y ? [['real', Q.y]] : [['you', Q.guess], ['real', Q.y]], E = l.map(([k, y]) => { const e = el('span', 'en ' + k); e.append(el('i', '', tx(k)), el('b', '', String(y))); U.ru.append(e); return { e, x: xOf(y), w: e.offsetWidth }; }); for (const q of E) q.l = clamp(q.x - q.w / 2, 0, U.w - q.w); if (E[1]) { const [a, b] = E[0].x < E[1].x ? E : [E[1], E[0]], over = a.l + a.w + 14 - b.l; if (over > 0) { a.l -= over / 2; b.l += over / 2; if (a.l < 0) { b.l -= a.l; a.l = 0; } if (b.l + b.w > U.w) { a.l -= b.l + b.w - U.w; b.l = U.w - b.w; } } } for (const q of E) q.e.style.left = q.l + 'px'; }
function set(y) { if (Q.done || busy) return; y = clamp(y, Y0, Y1); if (Q.guess === y) return; Q.guess = y; U.ok.disabled = false; M.uisfx?.play('tick'); needle(); } const step = d => set((Q.guess || 1630) + d);

/* ---------- 镜头：把所看之处摆在没有被遮住的地方正中；可以推近，不能拉远，也移不出原来的一框 ---------- */
let pan = { f: 1, x: 0, y: 0 }, aside = [0, 0]; const D0 = 870.7 * Math.PI / 180;
function room() { const s = small(), r = Q.done && U.box.classList.contains('open'); return { w: r && !s ? M.VW - U.res.offsetWidth - 24 : M.VW, h: M.VH - (r && s ? U.res.offsetHeight + U.bar.offsetHeight : U.bar.offsetHeight) }; }
function frame(fast) {
  const { w, h } = room(), z0 = .5 * Math.min(w, h) / (Q.r * D0) / (M.scale() / M.cam.z), z = z0 > .5 && z0 < .645 ? z0 < .56 ? .5 : .645 : z0 /* 这一段远近上，东亚的国名正由一套换成另一套，两套都淡，让开 */, tx0 = w / 2 + aside[0], ty = h / 2 + aside[1], v = () => { const p = M.S(M.cam.x, M.cam.y); return [p[0], p[1]]; }; if (fast) { M.look(Q.lo, Q.la, z); for (let i = 0; i < 2; i++) { const [cx, cy] = v(), p = H.xy(Q.lo, Q.la), c = H.ll(cx + p[0] - tx0, cy + p[1] - ty); if (c) M.look(c[0], c[1], z); } return; }
  const [cx, cy] = v(), mx = w / 2 * (pan.f - .5), my = h / 2 * (pan.f - .5); pan.x = clamp(pan.x, -mx, mx); pan.y = clamp(pan.y, -my, my); M.goto(Q.lo, Q.la, z * pan.f, 0, cx - tx0 + pan.x, cy - ty + pan.y);
}
/* 线索所说的地方若在画面边上或被结果卡挡住，镜头往那边让一点，至多让画面的三成 */
function lean() {
  aside = [0, 0]; if (!RG.length) return; const { w, h } = room(), q = H.xy(Q.lo, Q.la), P = RG.map(r => H.xy(r[1], r[2])).filter(p => p[2] > .2).map(p => [p[0] + w / 2 - q[0], p[1] + h / 2 - q[1]]); if (!P.length || q[2] < .2) return;
  const fit = (l, a, b, m) => { const lo = Math.min(...l), hi = Math.max(...l), d = hi - lo > b - a ? (a + b - lo - hi) / 2 : lo < a ? a - lo : hi > b ? b - hi : 0; return clamp(d, -m, m); }, s = small(); aside = [fit(P.map(p => p[0]), s ? 30 : 46, w - (s ? 90 : 120), w * .3), fit(P.map(p => p[1]), s ? 64 : 52, h - 44, h * .3)];
}
function grab(net) {
  const P = new Map(), zoom = (k, x, y) => { const { w, h } = room(), a = x - w / 2, b = y - h / 2, f = clamp(pan.f * k, 1, 3.2), t = f / pan.f; pan = { f, x: (pan.x + a) * t - a, y: (pan.y + b) * t - b }; frame(); net.classList.toggle('in', f > 1.01); }; net.addEventListener('wheel', e => { e.preventDefault(); if (!busy) { const b = net.getBoundingClientRect(); zoom(Math.exp(-clamp(e.deltaY, -240, 240) * .0018), e.clientX - b.left, e.clientY - b.top); } }, { passive: false });
  net.addEventListener('pointerdown', e => { net.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); }); net.addEventListener('pointermove', e => { const o = P.get(e.pointerId); if (!o || busy) return; const n = [e.clientX, e.clientY]; if (P.size === 2) { const q = [...P].find(([k]) => k !== e.pointerId)[1], a = Math.hypot(o[0] - q[0], o[1] - q[1]), b = Math.hypot(n[0] - q[0], n[1] - q[1]), r = net.getBoundingClientRect(); if (a > 8) zoom(b / a, (n[0] + q[0]) / 2 - r.left, (n[1] + q[1]) / 2 - r.top); } else { pan.x -= n[0] - o[0]; pan.y -= n[1] - o[1]; frame(); } P.set(e.pointerId, n); }); for (const k of ['pointerup', 'pointercancel']) net.addEventListener(k, e => P.delete(e.pointerId));
}

/* ---------- 出题 ---------- */
function open(o) {
  const n = today(), k = o?.n; let q; if (Number.isInteger(k) && k > 0 && k < n) q = quiz(k); else q = quiz(n); q.day = q.n === n; if (o && Number.isInteger(o.e) && q.n === k) q.foe = { e: o.e, h: !!o.h }; return start(q);
}
function drill() { const n = today(), next = new Set(Array.from({ length: 31 }, (_, i) => (n - 1 + i) % T.length)); let i; do i = Math.floor(Math.random() * T.length); while (next.has(i) || i === Q?.i || Math.abs(Y0 + T[i][0] - (Q?.y || 0)) < 6); const q = quiz(0, i); return start(q); }
async function start(q) {
  if (!M.mode.ready && !M.world.gl?.JX) return; const my = ++turn; M.cai.swift = 0; if (!U) build(); busy = true; clearRings(); if (!on) { on = true; prev = H.view(); prev.restoreReading=M.rememberReading(); offs = [H.onDraw(ring), H.onLang(() => { if (on) words(); })]; } U.box.classList.remove('off'); B.classList.add('caing'); U.mu.classList.add('on'); await later(220); if (my !== turn) return;
  Q = q; log = { ...log, ...load() } /* 别的窗口里可能已经猜过 */; Q.lord = lord(q); pan = { f: 1, x: 0, y: 0 }; aside = [0, 0]; U.net.classList.remove('in'); unhide ||= H.hide(HIDE); const was = q.day && log[q.n]; if (was) { q.guess = was[0]; q.hint = !!was[1]; q.done = true; } bare = !q.done || few(); U.box.classList.remove('open', 'land'); U.box.classList.toggle('done', q.done); U.big.textContent = ''; words();
  await H.go({ d: dOf(q.y), p: [q.lo, q.la, q.r], w: 'world', l: 'map' }, { fast: true, card: false }); if (my !== turn) return; if (q.done) { fill(); U.box.classList.add('open'); } M.huds?.(); frame(true); if (q.done) { lean(); frame(true); } M.dirty(); setTimeout(() => { if (on && my === turn) M.huds?.(); }, 300); await later(620); if (my !== turn) return; busy = false;
  // 出题遮罩尚未收起时，用户也可能已经旋转了屏幕。
  const vb=U.sv.viewBox.baseVal;
  if (vb.width!==U.sv.clientWidth || vb.height!==U.sv.clientHeight) { rule(); ends(); frame(true); }
  U.mu.classList.remove('on'); (q.done ? U.x : U.knob).focus({ preventScroll: true });
}
const foeT = q => !q.foe ? '' : q.foe.e === 0 ? tx('foe0') : q.foe.e === 1 ? tx('foe1') : tx('foe', { n: q.foe.e });
function words() {
  const q = Q; U.box.setAttribute('aria-label', H.name?.('cai') || tx('ask')); U.x.setAttribute('aria-label', tx('close')); U.knob.setAttribute('aria-label', tx('aria')); U.no.textContent = noT(q) + (q.done && q.hint ? '　' + tx('hinted') : ''); U.ask.textContent = tx('ask'); tips();
  U.foe.textContent = foeT(q); U.hb = btn('h', tx('hint'), () => { q.hint = true; tips(); rule(); U.hb.hidden = true; }); U.hb.hidden = q.hint || !q.lord; U.ok = btn('m', tx('ok'), answer); U.ok.disabled = !q.guess; U.ac.replaceChildren(U.ok, U.hb); U.ac.hidden = q.done; if (q.done) fill(); rule(); ends();
}
/* 称号照各国卡片；女王改称女王，注在括号里的兼衔不写 */
const said = l => { const q = /（女王）/.test(l.l), t = q ? '女王' : /克伦威尔/.test(l.l) ? l.t : l.t.replace(/[（，或].*$/, ''), n = M.tr(l.l); return { c: M.tr(l.c), t: M.tr(t), l: q ? n.replace(/\s*[（(][^（()）]*[)）]\s*$/, '') : n }; };
function tips() { const q = Q, l = q.lord; U.tip.replaceChildren(); if (q.hint && l) U.tip.append(el('b', '', tx('hintT', said(l))), el('span', '', tx('hintR'))); else if (!q.done) U.tip.append(el('span', '', tx('how'))); }

/* ---------- 猜完：地图从所猜的一年走到实际的一年 ---------- */
async function answer() {
  const q = Q, my = turn; if (q.done || busy || !q.guess) return; q.done = busy = true; if (q.day) { log = { ...log, ...load() }; log[q.n] ||= [q.guess, q.hint ? 1 : 0] /* 以第一次猜的为准 */; save(); } pan = { f: 1, x: 0, y: 0 }; frame(); U.net.classList.remove('in'); U.box.classList.add('done'); U.ac.hidden = true; rule(); const a = dOf(q.guess), b = dOf(q.y), n = Math.abs(q.guess - q.y), T0 = 900 + Math.min(4600, 900 + n * 80);
  const to = d => { M.seek(M.pAt(d)); const y = Math.floor(d + 1e-6); if (U.big.textContent !== String(y)) { U.big.textContent = y; M.uisfx?.play('tick'); } needle(d - AT); }; M.cai.swift = .55; to(a); M.huds?.();
  if (n && !M.REDUCED) await new Promise(r => { const t0 = performance.now(), f = t => { if (my !== turn) return r(); const u = clamp((t - t0 - 900) / (T0 - 900), 0, 1), e = u * u * u * (u * (6 * u - 15) + 10); to(a + (b - a) * e); u < 1 ? requestAnimationFrame(f) : r(); }; requestAnimationFrame(f); }); if (my !== turn) return;
  to(b); M.cai.swift = 0; U.box.classList.add('land'); M.uisfx?.play(n ? 'seal1' : 'reign1'); ends(); fill(); bare = few(); M.dirty(); await later(n ? 950 : 1250); if (my !== turn) return; U.box.classList.add('open'); busy = false; M.huds?.(); lean(); frame(); setTimeout(() => { if (on && my === turn) M.huds?.(); }, 1300) /* 镜头停稳后，国名再让一次圈旁的字 */; U.res.querySelector('.m')?.focus({ preventScroll: true });
}
function fill() {
  const q = Q, n = Math.abs(q.guess - q.y), r = U.res, top = el('div', 'tp'), bd = el('div', 'bd'), ft = el('div', 'ft'), sec = (t, ...l) => { const s = el('section'); s.append(el('h3', '', t), ...l); bd.append(s); }; top.append(el('b', 'ye', tx('y', { y: q.y })), el('p', 'of', offT(n)), ...(q.foe ? [el('p', 'fo', foeT(q))] : []));
  q.clue ||= clues(q); const cl = q.clue.map((g, i) => g && el('p', 'cl', tx(i ? 'ca' : 'cb', { y: g.y, c: cityT(g.c), b: M.tr(g.n) }))).filter(Boolean); if (cl.length) sec(tx('clue'), ...cl);
  const e = q.deeds ||= deeds(q.y); if (e.l.length) { const u = el('ul'); for (const d of e.l) { const li = el('li'), b = btn('', '', () => { quit(true); H.go({ d: d.d, w: 'world', l: 'map', c: 'e:' + d.key }); }), p = placeT(String(d.p || d.r || '').split('　')[0]); b.append(el('span', '', e.wide ? `${tx('y', { y: Math.floor(d.d + 1e-6) })}　${p}` : p), el('strong', '', M.tr(d.t))); li.append(b); u.append(li); } sec(tx(e.wide ? 'nev' : 'evs'), u); }
  if (q.day) { const k = streak(q.n), l = all().slice(-10), g = el('div', 'gr'), mx = Math.max(12, ...l.map(miss)); for (const i of l) { const c = el('span', i === q.n ? 'c now' : 'c'), b = el('i'), v = miss(i); b.style.height = v ? 3 + Math.sqrt(v / mx) * 25 + 'px' : '0'; c.append(el('em', '', String(v)), b); if (!v) c.classList.add('z'); g.append(c); } const s = el('section', 'my'), w = el('p'); w.append(el('span', '', k > 1 ? tx('streak', { n: k }) : tx('streak1')), el('span', '', tx('avg', { n: one(mean()) }))); if (l.length > 1) s.append(w, el('h3', '', tx('last')), g); else s.append(w); s.append(el('p', 'nx', tx('next'))); bd.append(s); }
  const mo = btn(q.day ? '' : 'm', tx('more'), drill), go = btn('', tx('go'), () => quit(true)); if (q.day) ft.append(btn('m', tx('share'), share)); ft.append(mo, go); if (!q.day) ft.append(btn('', tx('today'), () => open())); r.replaceChildren(top, bd, ft); marks();
}
/* 线索所说的城，图上圈出来 */
let RG = []; const clearRings = () => { RG = []; U?.rings.replaceChildren(); }; /* 地图上没有排出名字的，在圈旁补一个 */
function marks() { clearRings(); for (const g of Q.clue || []) if (g && !RG.some(q => q[3] === g.c)) { const e = el('i'); const b = el('b', '', cityT(g.c)); b.id = 'cai-r' + RG.length; e.append(b); U.rings.append(e); RG.push([e, g.c.lon, g.c.lat, g.c]); } ring(); }
const named = c => !bare && (c.n && M.cam.z > (M.world.NEAR ?? 9) ? c.n.want && c.n.ok && c.n.lab > .5 : c.vis && c.on);
function ring() { const P = RG.map(q => H.xy(q[1], q[2])), W = RG.length && room().w; RG.forEach(([e, , , c], i) => { const [x, y, f] = P[i], o = P[1 - i]; e.style.transform = `translate(${x}px,${y}px)`; e.style.visibility = f > .2 ? '' : 'hidden'; e.classList.toggle('l', x > W - 110 || !!o && Math.abs(o[1] - y) < 26 && o[0] > x && o[0] - x < 120); e.classList.toggle('n', !named(c)); }); }

/* ---------- 成绩图：图上不写答案，也不留城市 ---------- */
function share() {
  const q = Q, e = Math.abs(q.guess - q.y), k = streak(q.n), d = () => $('hd-share'); bare = true; M.dirty(); H.share({ kind: 'cai', obj: { n: q.n, e, ...(q.hint ? { h: 1 } : {}) }, words: false, title: tx('share'), file: 'liangdu-jiashen-cai-' + q.n, poster: () => ({ view: { d: dOf(q.y), p: [q.lo, q.la, q.r], w: 'world', l: 'map' }, hide: HIDE, big: tx('ask'), name: offT(e), lines: [`${noT(q)}　${k > 1 ? tx('streak', { n: k }) : tx('streak1')}${q.hint ? '　' + tx('hinted') : ''}`], scan: tx('scan') }) });
  d()?.addEventListener('close', () => { bare = !on ? false : !Q.done || few(); M.dirty(); }, { once: true });
}
/* stay：留在这一年的地图上；否则回到打开以前的地方。没有猜就关上的，不停在题目那一年，免得露出答案 */
let backToQuiz=false;
async function quit(stay) {
  if (!on) return; const my = ++turn; on = false; busy = false; M.cai.swift = 0; clearRings(); offs.forEach(f => f()); offs = []; const v = prev; prev = null; U.box.classList.add('off'); if (!stay) { U.box.classList.remove('off'); U.mu.classList.add('on'); await later(220); if (my !== turn) return; bare = false; await H.go(v, { fast: true, card: false }); if (my !== turn) return; v.restoreReading?.(); U.box.classList.add('off'); setTimeout(() => U.mu.classList.remove('on'), 300); } bare = false; unhide?.(); unhide = null; B.classList.remove('caing'); M.dirty(); if (backToQuiz && !stay) arcade.enter(); backToQuiz=false;
}

/* 猜着的时候网址里换了别的链接，或显卡重置要重新载入：当即收起，年月先退回打开以前，免得停在题目那一年 */
function drop() { backToQuiz=false;
  if (!on) return; turn++; on = busy = bare = false; M.cai.swift = 0; clearRings(); offs.forEach(f => f()); offs = []; const v = prev; prev = null; U.box.classList.add('off'); U.mu.classList.remove('on'); H.share.close(); unhide?.(); unhide = null; B.classList.remove('caing'); if (v?.d) { M.seek(M.pAt(v.d)); v.restoreReading?.(); } M.dirty();
}
addEventListener('hashchange', () => { if (location.hash.length > 1 && !/^#hd=/.test(location.hash)) drop(); }, true); for (const i of ['ws', 'ln']) $(i)?.addEventListener('webglcontextlost', drop, true);

/* ---------- 按键：猜的时候别处的快捷键一律不起作用 ---------- */
function key(e) {
  if (!on || document.querySelector('dialog:modal')) return false; if (e.ctrlKey || e.metaKey || e.altKey || /^F\d/.test(e.key)) return true; const b = e.target.closest?.('#cai button'), d = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, PageDown: -10, PageUp: 10, Home: -999, End: 999 }[e.key];
  if (e.key === 'Escape') quit(false); else if (e.key === 'Tab') { const l = [...U.box.querySelectorAll('button,[tabindex="0"]')].filter(q => q.offsetWidth && !q.disabled && q.tabIndex >= 0 && getComputedStyle(q).visibility !== 'hidden'), i = l.indexOf(document.activeElement); l[(i + (e.shiftKey ? -1 : 1) + l.length) % l.length]?.focus(); } else if (d && !Q.done) step(d); else if ((e.key === 'Enter' || e.key === ' ') && b) return true; else if (e.key === 'Enter' && !Q.done) answer(); else if (Q.done && U.res.contains(e.target)) return true; e.preventDefault(); return true;
}
{ const k = M.modebar.key; M.modebar.key = e => { if (key(e)) { e.stopImmediatePropagation(); return; } k(e); }; }
addEventListener('resize', () => { if (on && Q && !U.mu.classList.contains('on')) setTimeout(() => { if (on) { rule(); ends(); frame(true); } }, 120); });
const oldRoute = { clean: o => Number.isInteger(o.n) && o.n > 0 && o.n < 1e6 ? { n: o.n, ...(Number.isInteger(o.e) && o.e >= 0 && o.e <= Y1 - Y0 ? { e: o.e } : {}), ...(o.h ? { h: 1 } : {}) } : null, open: o => open(o) };
M.cai = { swift: 0 /* 疆域换色用几秒，0 照平常；见 world.js refresh */, open: o=>o?.n ? open(o) : arcade.enter(o), close: () => arcade.active ? arcade.exit() : quit(false), drop:()=>{arcade.drop();drop()}, get on() { return on || arcade.active; }, T, quiz, start, clues, deeds, lord };



function atlasQuiz(M,H,places,years,catalog,shapes,daily){
// 两端共用的出题和计分。联机以服务端保存的题目与提交时间为准。
function AtlasRules(places,years,catalog) {
  const modes=['country','era','city','year','turn','mix','order'];
  // 第 3 项为辨识度分组，0 专用于同一国的时代序列。小地名和年份始终分开抽取。
  const regions=new Map(),periods=new Map();
  catalog.forEach((row,id)=>{
    const group=row[2]?regions:periods,key=row[2]?row[3]:row[0];
    if(!group.has(key))group.set(key,[]);
    group.get(key).push(id);
  });
  const areas=[...regions.keys()];
  const accepts=(mode,area)=>area==='all'||(mode==='country'&&regions.has(area));
  const random=()=>crypto.getRandomValues(new Uint32Array(1))[0]/4294967296;
  function game(mode,seed=0,level=2,area='all') {
    if(!accepts(mode,area))throw Error('area');
    if(!modes.includes(mode)||![1,2,3].includes(level))throw Error('mode');
    // 朋友挑战只需题组号即可重现五张题图、出题顺序和各题选项。
    const rand=seed?()=>((seed=seed*48271%2147483647)-1)/2147483646:random;
    const pick=a=>a[Math.floor(rand()*a.length)];
    function mix(a) {
      a=[...a];
      for(let i=a.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
      return a;
    }
    const used=new Set(),ruled=new Set(),ym=new Set();
    const order=mode==='mix'?['country','city','year','era','turn']:Array(5).fill(mode);
    const scopes=mode==='country'&&area==='all'?mix(areas):null;
    const realms=order.includes('era')||order.includes('order')?mix([...periods.keys()]):[];
    // 全域局每题换一个地区。选定地区后五题不重名，错项始终来自同一批地名。
    const deck=order.map((k,i)=>{
      const count=[0,3,4,6][level];
      if(k==='country'){
        const region=scopes?scopes[i]:area==='all'?pick(areas):area;
        const ids=regions.get(region),pool=ids.filter(id=>!used.has(catalog[id][0]));
        const best=pool.filter(id=>catalog[id][2]===level);
        const candidates=level===1?pool.filter(id=>catalog[id][2]<3):pool;
        const figure=pick(best.length&&rand()<.64?best:candidates.length?candidates:pool);
        const [country,year,,,home,box,clue]=catalog[figure];
        used.add(country);
        const [lo,la]=box,scale=Math.cos(la*Math.PI/180);
        // 高手局优先挑邻近地区，入门局留出一处参照地名。
        let others=ids.filter(id=>id!==figure);
        if(level===1&&clue[0]==='nearby')others=others.filter(id=>catalog[id][0]!==clue[1]);
        if(level===3){
          const near=id=>Math.hypot((catalog[id][5][0]-lo)*scale,catalog[id][5][1]-la);
          others.sort((a,b)=>near(a)-near(b));
          others=others.slice(0,8);
        }
        const choices=mix([country,...mix(others).slice(0,count-1).map(id=>catalog[id][0])]);
        return {k,level,figure,year,country,region,home,p:box.slice(0,3),choices,clue};
      }
      if(k==='order'){
        const country=realms.pop(),ids=periods.get(country);
        // 入门给较远的两期。进阶、高手可抽到相邻年份。展示顺序与答案相互独立。
        const figures=mix(level===1?[pick(ids.slice(0,2)),pick(ids.slice(-2))]:mix(ids).slice(0,level+1));
        const sequence=figures.map((_,j)=>j).sort((a,b)=>catalog[figures[a]][1]-catalog[figures[b]][1]);
        const figure=figures[sequence[0]], [,year,,region,,box]=catalog[figure];
        return {k:'country',order:true,level,country,figures,sequence,figure,year,region,p:box.slice(0,3)};
      }
      if(k==='era'){
        const country=realms.pop(),ids=periods.get(country);
        // 入门分别从前、中、后三期取一幅作选项，另取未入选的一幅画虚线。
        const picks=level===1?[0,2,4].map(n=>pick(ids.slice(n,n+2))):mix(ids).slice(0,count);
        const figure=pick(picks),[,year,,region,home,box]=catalog[figure];
        const ref=level===1?ids.find(id=>!picks.includes(id)):null;
        const dates=picks.map(id=>catalog[id][1]).sort((a,b)=>a-b);
        return {k:'country',era:true,level,figure,ref,year,country,region,home,p:box.slice(0,3),dates};
      }
      if(k==='year'){
        const [n,x,y,r]=pick(years.filter(a=>![...ym].some(b=>Math.abs(a[0]-b)<7)));
        ym.add(n);
        const lo=level===1?Math.max(1571,Math.min(1672,1571+n-Math.floor(rand()*51))):1571;
        return {k,level,lo,hi:level===1?lo+50:1722,p:[x,y,r],year:1571+n,chart:years.findIndex(a=>a[0]===n&&a[1]===x&&a[2]===y&&a[3]===r)};
      }
      if(k==='turn'){
        // 每局同城只出一次，优先选择不同的接管方。
        const pool=places.filter(row=>row[10]&&!used.has(row[0]));
        const fresh=pool.filter(row=>!ruled.has(row[10][1]));
        const [name,x,y,start,prior,r,,,,,[year,country,others]]=pick(fresh.length?fresh:pool);
        const choices=mix([country,...mix(others).slice(0,level===1?2:3)]);
        used.add(name);ruled.add(country);
        return {k,level,name,x,y,p:[x,y,r],start,prior,hi:start+[0,30,45,60][level],year,country,choices};
      }
      const valid=places.filter(a=>a[6]===level&&!used.has(a[0]));
      const fresh=valid.filter(a=>!ruled.has(a[4]));
      const [name,x,y,year,country,r,,,story]=pick(fresh.length?fresh:valid);
      used.add(name);ruled.add(country);
      const a=rand()*Math.PI*2,m=r*(.26+rand()*.38);
      const q={k,level,name,x,y,country,year,story:story||[],p:[x+Math.cos(a)*m/Math.cos(y*Math.PI/180),y+Math.sin(a)*m*.73,r]};
      return q;
    });
    // 先定下五幅图和年份，再抽国名。已有的题组链接仍能打开同一组图。
    for(const q of deck)if(q.era){
      const others=mix([...periods.keys()].filter(c=>c!==q.country));
      q.choices=mix([q.country,...others.slice(0,q.dates.length-1)]);
    }
    return deck;
  }
  const distance=([x,y],[u,v])=>{
    const d=Math.PI/180;
    const a=Math.sin((y-v)*d/2)**2+Math.cos(y*d)*Math.cos(v*d)*Math.sin((x-u)*d/2)**2;
    return Math.round(12742*Math.asin(Math.sqrt(Math.min(1,a))));
  };
  function valid(q,a){
    if(q.order)return Array.isArray(a)&&a.length===q.figures.length&&new Set(a).size===a.length&&
      Array.from(a).every(v=>Number.isInteger(v)&&v>=0&&v<a.length);
    if(q.era||q.k==='turn'){
      if(!Array.isArray(a)||a.length!==2||!Number.isInteger(a[0])||a[0]<0||a[0]>=q.choices.length||!Number.isInteger(a[1]))return false;
      return q.era?q.dates.includes(a[1]):a[1]>q.start&&a[1]<=q.hi;
    }
    if(q.k==='city')return Array.isArray(a)&&a.length===2&&a.every(Number.isFinite)&&Math.abs(a[0])<=180&&Math.abs(a[1])<=90;
    return Number.isInteger(a)&&(q.k==='year'?a>=q.lo&&a<=q.hi:a>=0&&a<q.choices.length);
  }
  function judge(q,a,hint=false){
    if(!valid(q,a))return {a:null,n:null,score:0};
    if(q.order){
      // 每一对图的相对先后独立计分。只在最后四舍五入。
      const pairs=a.length*(a.length-1)/2;
      let n=0;
      for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)
        if(q.sequence.indexOf(a[i])>q.sequence.indexOf(a[j]))n++;
      return {a,n,pairs,score:Math.round(1000*(pairs-n)/pairs)};
    }
    if(q.era){
      const n=Math.abs(q.year-a[1]),realm=q.choices[a[0]]===q.country?(hint?280:400):0,when=n?0:(hint?420:600);
      return {a,n,realm,when,score:realm+when};
    }
    if(q.k==='turn'){
      const n=Math.abs(q.year-a[1]),realm=q.choices[a[0]]===q.country?400:0,when=Math.round(600*Math.exp(-n/[0,9,6,4][q.level]));
      return {a,n,realm,when,score:realm+when};
    }
    const n=q.k==='year'?Math.abs(q.year-a):q.k==='city'?distance([q.x,q.y],a):+(q.choices[a]!==q.country);
    const score=q.k==='country'?(n?0:hint?700:1000):
      q.k==='year'?Math.round(1000*Math.exp(-n/[0,21,17,11][q.level])):Math.round(1000*Math.exp(-Math.max(0,n-20)/[0,620,400,250][q.level]));
    return {a,n,score};
  }
  // 在双方都交卷前，响应不带答案、对手选项或正确城市坐标。
  function prompt(q){
    const {k,p,choices,year,name,level,lo,hi}=q;
    if(q.order)return {k,order:true,level,figures:q.figures,country:q.country,region:q.region};
    if(k==='turn')return {k,level,p,choices,name,start:q.start,prior:q.prior,hi};
    if(k==='year')return {k,level,p,lo,hi,chart:q.chart};
    if(q.era)return {k,era:true,level,choices,dates:q.dates,figure:q.figure,ref:q.ref};
    if(k==='country')return {k,level,choices,figure:q.figure,region:q.region,...(level<3?{year}:{}),...(level===1?{clue:q.clue}:{})};
    return {k,level,p,year,name,...(level===1?{clue:q.country}:{})};
  }
  // 同一局的提示固定，重选国家不能重抽。两步各自排除一半，联机不提供提示。
  function excluded(q,seed,i,dates=false){
    const opts=dates?q.dates:q.choices,correct=dates?q.year:q.country;
    const pool=opts.flatMap((v,j)=>v===correct?[]:[j]),out=new Set();
    let state=(seed+37*(i+1)+(dates?8311:0))%2147483647||1;
    while(out.size<opts.length/2&&pool.length){
      state=state*48271%2147483647;
      const named=q.clue?.[0]==='nearby'?pool.findIndex(j=>opts[j]===q.clue[1]):-1;
      const [j]=pool.splice(named<0?Math.floor(state/2147483647*pool.length):named,1);
      out.add(j);
    }
    return out;
  }
  return {game,modes,judge,valid,prompt,random,distance,accepts,areas,excluded};
}

// 顺序为简体（繁体由地图统一转换）、英语、日语、韩语。
const lines={
 title:['看图猜史','Map Quiz','地図クイズ','지도 퀴즈'],
 label:['两度甲申','The Two Jiashen Years','両度甲申','두 번의 갑신년'],
 country:['猜国家','Name the country','国当て','나라 맞히기'],
 city:['找名城','Find the city','都市探し','도시 찾기'],
 year:['猜年份','Guess the year','年当て','연도 맞히기'],
 turn:['易帜之年','Changing hands','交代の年','주인이 바뀐 해'],
 turnL:['先猜归了哪国，再猜易手之年','Who took the city next, and when?','次の支配国とその年を当てる','다음 주인과 그 해를 맞혀 보세요'],
 take:['{0}接下来归谁？','Who took {0} next?','次に{0}を治めたのは？','다음으로 {0}의 주인은?'],
 when:['{0}哪一年易手？','When did {0} change hands?','{0}の支配が変わったのは？','{0}의 주인이 바뀐 해는?'],
 halves:['国家 400 分，年份最多 600 分','400 for the country, up to 600 for the year','国は400点、年は近いほど高く最高600点','나라 400점, 연도는 가까울수록 최대 600점'],
 change:['重选国家','Change country','国を選び直す','나라 다시 선택'],
 replay:['重看易帜','Replay','再生','다시 보기'],
 original:['原题 {0} 年','Asked about {0}','出題年 {0}年','출제 연도 {0}년'],
 peerReady:['对方已准备好','Friend is ready','相手は準備完了','상대 준비 완료'],
 mix:['混合赛','Mixed','総合','혼합'],
 duel:['联机对战','Play a friend','対戦','친구와 대결'],
 countryL:['看轮廓辨地名，也可挑战大国断代','Identify outlines or date a great power','輪郭で地域や大国の時代を当てる','윤곽으로 지역과 강대국의 시대 맞히기'],
 order:['疆域排序','Border timeline','領土の変遷','영토 순서'],
 orderIntro:['按年代从早到晚排。每排对一对图，就得这一对的分。','Earliest to latest. Each pair in the right order earns points.','古い順に選択。前後関係が正しい組ごとに得点。','오래된 순서로 고르세요. 순서가 맞는 그림 쌍마다 득점합니다.'],
 order1:['两幅图比先后，给出两个年份','2 maps with both years given','二つの年に二枚を当てはめる','두 연도에 맞춰 지도 두 장 정렬'],
 order2:['三图排序，留意疆界的进退','3 maps. Watch the shifting borders.','国境の変化を見て三枚を並べる','국경의 변화로 지도 세 장 정렬'],
 order3:['四图排序，细看边界和飞地','4 maps. Look for small changes.','細部を見比べて四枚を並べる','작은 변화를 살펴 지도 네 장 정렬'],
 askOrder:['{0}的疆域，哪幅最早？','{0} — Which came first?','{0}、最も古いのは？','{0}의 가장 이른 시기는?'],
 tapOrder:['从早到晚依次点图，再点可取消','Tap in time order. Tap again to undo.','古い順に選択。再度押すと解除','오래된 순으로 선택, 다시 누르면 취소'],
 chart:['图 {0}','Map {0}','地図 {0}','지도 {0}'],
 position:['第 {0} 位','Position {0}','{0}番目','{0}번째'],
 undo:['撤销','Undo','一つ戻す','되돌리기'],
 confirmOrder:['确定顺序','Submit','決定','순서 확정'],
 enlarge:['放大对照','Zoom in','拡大比較','확대 비교'],
 overview:['并排看图','Overview','一覧','모두 보기'],
 rightOrder:['正确顺序　{0}','Answer  {0}','正解　{0}','정답  {0}'],
 pairs:['对了 {0}/{1} 组','{0}/{1} pairs','{0}/{1}組正解','{0}/{1}쌍 정답'],
 mixL:['五种题型各一题，也可玩今日五题','Five modes, one of each. Daily or random','五種類を一問ずつ。今日の五問も','다섯 유형을 한 문제씩, 오늘의 다섯 문제'],
 mixIntro:['随机五题，依次猜地名、找城、猜年份、辨疆域、猜易帜。','Random game. Outlines, cities, dates, borders and changes of rule.','地名、都市、年代、領土、支配の交代を一問ずつ。','지역, 도시, 연도, 영토, 주인 교체를 한 문제씩.'],
 todayFive:['今日五题','Daily five','今日の五問','오늘의 다섯 문제'],
 randomMix:['随机五题','Random five','別の五問','무작위 다섯 문제'],
 tryMix:['试试混合赛','Play mixed','総合に挑戦','혼합 도전'],
 resumeGame:['继续上局','Resume','続きから','이어하기'],
 reviewBook:['错题本','Missed maps','復習帳','오답 노트'],
 reviewDone:['重练成绩','Review score','復習結果','복습 결과'],
 bookIntro:['排序要全对，其余题达到 700 分即移出。保留最近 60 题。','Order every map correctly or earn 700 in other modes to clear a question. Last 60 saved.','並べ替えは全問正解、ほかは700点で卒業。直近60問を保存。','순서 문제는 모두 정답, 그 외에는 700점 이상이면 삭제됩니다. 최근 60문제 저장.'],
 emptyBook:['暂无错题。单人和联机的错题都会记在这里。','No missed maps. Solo and multiplayer mistakes will appear here.','復習する問題はありません。一人用と対戦の誤答がここに残ります。','오답이 없습니다. 혼자 또는 대결에서 틀린 문제가 여기에 저장됩니다.'],
 every:['全部','All','すべて','전체'],
 startReview:['重练 {0} 题','Retry {0}','{0}問を復習','{0}문제 복습'],
 practiceOne:['重练　{0}','Retry {0}','復習　{0}','다시 풀기 {0}'],
 remove:['移出','Remove','外す','삭제'],
 retryWrong:['重练本局错题（{0}）','Retry missed maps ({0})','誤答を復習（{0}）','틀린 문제 다시 풀기 ({0})'],
 mastered:['本次已掌握 {0} / {1} 题','Cleared {0} / {1}','{0} / {1} 問をクリア','{0} / {1} 문제 해결'],
 retryBatch:['再练错题','Retry','再挑戦','다시 풀기'],
 duelBook:['本局错题已记入错题本','Missed maps saved for review','誤答を復習帳に保存しました','오답 노트에 저장했습니다'],
 prevYear:['前一年','Previous year','前年','이전 해'],
 nextYear:['后一年','Next year','翌年','다음 해'],
 compareYear:['看你猜的年份','See your year','選んだ年を見る','내가 고른 연도 보기'],
 mapClue:['断代线索','Map clues','年代の手がかり','연도 단서'],
 aim:['十字定位','Crosshair','照準を使う','십자선'],
 aimTip:['拖动地图，让城址对准十字中心','Move the map to put the city under the crosshair','地図を動かして都市を十字の中心に合わせる','도시가 십자선 중앙에 오도록 지도를 움직이세요'],
 tapMode:['点图定位','Tap map','タップで指定','지도 터치'],
 tally:['累计 {0} 分','Total {0}','合計 {0} 点','누적 {0}점'],
 correctArea:['答案　{0}','Answer  {0}','正解　{0}','정답  {0}'],
 yourArea:['你选　{0}','You  {0}','回答　{0}','내 선택  {0}'],
 zoomTip:['点小图放大，点大图选择或取消','Tap a thumbnail to zoom, the large map to select','小図で拡大、大図で選択・解除','작은 그림으로 확대, 큰 그림으로 선택 또는 취소'],
 traceDate:['叠看 {0} 年','Overlay {0}','{0}年と比較','{0}년 겹쳐 보기'],
 traceOff:['收起虚线','Hide outline','比較を閉じる','비교선 숨기기'],
 dottedDate:['虚线为 {0} 年','Dashed line  {0}','破線は{0}年','점선 {0}년'],
 era:['大国断代','Country & year','国と年代','나라와 연도'],
 localGame:['小国与地区','Local outlines','小国と地域','소국과 지역'],
 worldGame:['世界地图','World maps','世界地図','세계 지도'],
 chooseScope:['选择范围','Choose a region','出題範囲','출제 범위'],
 scope:['出题范围','Region','範囲','범위'],
 all:['各地混合','All regions','全地域','모든 지역'],
 varied:['每题换一个地区','A new region each round','毎回違う地域','매번 다른 지역'],
 oneArea:['同一区域，五题不重复','Five distinct local outlines','同じ地域で重複なしの五問','같은 지역 안에서 서로 다른 다섯 문제'],
 eraIntro:['一幅轮廓，先猜国家，再猜年份','One outline. Choose a country, then a year.','一枚の輪郭から国と年を順に当てる','하나의 윤곽을 보고 나라와 연도를 차례로 선택하세요'],
 ming:['明代省区','Ming provinces','明の両京十三省','명나라 양경십삼성'],
 korea:['朝鲜八道','Eight provinces of Korea','朝鮮八道','조선 팔도'],
 han:['日本诸藩','Japanese domains','日本の諸藩','일본의 여러 번'],
 italy:['意大利诸邦','Italian states','イタリア諸邦','이탈리아 여러 나라'],
 empire:['神圣罗马帝国诸邦','Imperial states','神聖ローマ帝国諸邦','신성 로마 제국의 영방'],
 ports:['南洋诸国','Maritime Southeast Asia','南洋諸国','동남아시아 해상 왕국'],
 danube:['黑海与巴尔干','Black Sea and Balkans','黒海とバルカン','흑해와 발칸'],
 lowlands:['尼德兰联省','United Provinces','ネーデルラント連邦','네덜란드 연방'],
 deccan:['南印度诸国','South Indian states','南インド諸国','남인도 여러 나라'],
 askProvince:['这是哪里？','Which region is this?','どの地域でしょう？','어느 지역일까요?'],
 askCounty:['这是哪一省？','Which province is this?','どの州でしょう？','어느 주일까요?'],
 askHan:['这是哪一藩？','Which domain is this?','何藩でしょう？','어느 번일까요?'],
 askDo:['这是哪一道？','Which province is this?','何道でしょう？','어느 도일까요?'],
 askRealm:['这是哪一邦？','Which state is this?','どの領邦でしょう？','어느 영방일까요?'],
 askEra:['这是哪一年的哪一国？','Which country and year?','何年のどの国？','몇 년의 어느 나라일까요?'],
 datedRealm:['{0} 年的{1}','{1} in {0}','{0}年の{1}','{0}년의 {1}'],
 pickRealm:['选国家','Country','国を選ぶ','나라 선택'],
 pickDate:['选年份','Year','年を選ぶ','연도 선택'],
 latN:['约在北纬 {0}°','About {0}° N','北緯約{0}°','북위 약 {0}°'],
 latS:['约在南纬 {0}°','About {0}° S','南緯約{0}°','남위 약 {0}°'],
 nearby:['邻近{0}','Near {0}','{0}の近く','{0} 인근'],
 house:['藩主出自{0}','Ruled by {0}','藩主は{0}','번주 가문은 {0}'],
 unknown:['待猜年份','Which year?','出題年','맞힐 연도'],
 otherMap:['对照你的选择','Compare your pick','選んだ領域と比較','내가 고른 답 비교'],
 correctMap:['返回答案','Back to answer','答えに戻る','정답으로 돌아가기'],
 yourPick:['你的选择','Your pick','あなたの選択','내 선택'],
 lookAround:['看四邻','Show neighbors','周辺を見る','주변 보기'],
 focusPlace:['看本地','Zoom in','拡大','확대'],
 difficulty:['选择难度','Difficulty','難易度','난이도'],
 level1:['入门','Easy','入門','입문'],
 level2:['进阶','Medium','中級','중급'],
 level3:['高手','Hard','上級','고급'],
 nextTier:['挑战{0}','Try {0}','{0}へ','{0} 도전'],
 daily:['每日一题','Daily map','今日の一問','오늘의 문제'],
 levelIntro:['每局五题，分档记录最高分','Five maps per game. Separate records for each level.','全五問。難易度別に最高点を記録','다섯 문제, 난이도별 최고 점수 기록'],
 country1:['给出年份和一条线索，三选一','Year and a local clue, 3 choices','年と手がかりの三択','연도와 힌트, 3지선다'],
 country2:['给出年份，在同一地区中四选一','Year and 4 names from the same region','年と同じ地域の四択','같은 지역 4지선다, 연도 표시'],
 country3:['只看轮廓，从六个地方中辨认','6 nearby places, no year','年を隠して近くの六択','연도 없이 가까운 지역 6지선다'],
 era1:['国名和年份各三选一，有虚线作参照','3 countries, 3 dates, a comparison outline','国と年は各三択、別の年の国境線あり','나라와 연도 각 3지선다, 다른 해의 국경 표시'],
 era2:['国名和年份各四选一，只看当年的疆域','4 countries and 4 dates, one outline','国と年は各四択、輪郭のみ','나라와 연도 각 4지선다, 윤곽만 표시'],
 era3:['国名和年份各六选一，留意边境和飞地','6 countries and 6 dates. Look for enclaves.','国と年は各六択、国境や飛び地に注目','나라와 연도 각 6지선다, 국경과 월경지에 주의'],
 city1:['名城与都城，提示所属国家','Well-known cities with a country clue','国名がヒントの有名都市','국가 힌트가 있는 유명 도시'],
 city2:['隐去国名，凭山川海岸定位','Read the terrain without country labels','国名を隠して地形から探す','국명 없이 지형으로 찾기'],
 city3:['港口与边城，落点要更准','Ports and frontier towns, tighter scoring','港や国境の街をより正確に','항구와 국경 도시, 정밀한 위치'],
 year1:['保留国名，在 50 年内找答案','Country labels and a 50-year range','国名あり、50年間の範囲','국명 표시, 50년 범위'],
 year2:['保留国名，使用完整时间尺','Country labels and the full timeline','国名あり、全期間','국명 표시, 전체 연도'],
 year3:['隐去国名，年份相差越小越好','No labels, full range, tighter scoring','国名なし、全期間で精度を競う','국명 숨김, 전체 연도, 정밀한 채점'],
 turn1:['三选一，再猜随后 30 年中的哪一年','3 choices and a 30-year range','三択と30年間','3지선다, 30년 범위'],
 turn2:['四选一，时间尺放宽到 45 年','4 choices and a 45-year range','四択と45年間','4지선다, 45년 범위'],
 turn3:['四选一，在 60 年里猜准易手之年','4 choices, 60 years, tighter scoring','四択と60年間、採点は厳しく','4지선다, 60년 범위, 정밀한 채점'],
 mix1:['三选一，找城有国名提示，猜年份限 50 年','3 choices, city clues, 50-year range','三択、国名あり、50年','3지선다, 국명 힌트, 50년'],
 mix2:['四选一，找城隐去国名，猜年份用全尺','4 choices, no city clues, full timeline','四択、都市のヒントなし、全期間','4지선다, 국명 힌트 없이 전체 연도'],
 mix3:['轮廓六选一，猜年份隐去国名，计分更严','6 choices, fewer clues, tighter scoring','輪郭六択、国名なし、精度を競う','6지선다, 국명 숨김, 정밀한 채점'],
 homeland:['本土轮廓','Home territory','本土の輪郭','본토 윤곽'],
 territory:['疆域轮廓','Territorial outline','領土の輪郭','영토 윤곽'],
 east:['东亚','East Asia','東アジア','동아시아'],
 west:['欧洲','Europe','ヨーロッパ','유럽'],
 europePart:['欧洲部分','European territory','ヨーロッパの領土','유럽 영토'],
 north:['欧亚北部','Northern Eurasia','ユーラシア北部','유라시아 북부'],
 africa:['非洲','Africa','アフリカ','아프리카'],
 mid:['西亚及周边','Western Asia and nearby regions','西アジアと周辺地域','서아시아와 주변 지역'],
 south:['南亚','South Asia','南アジア','남아시아'],
 sea:['东南亚','Southeast Asia','東南アジア','동남아시아'],
 yearL:['猜地图年份，或给几幅疆域图排序','Date a map or put borders in order','地図の年当てと領土の並べ替え','지도 연도 맞히기 또는 영토 순서 정하기'],
 cityL:['在图上点出城址，越近得分越高','Drop a pin. The closer, the better.','地図に印を置き、近さを競う','실제 위치와 가까울수록 높은 점수'],
 duelL:['两人同图，五题定胜负','Two players, five shared maps','同じ地図で五問勝負','같은 지도에서 다섯 문제로 겨뤄 보세요'],
 ask:['这是哪一国？','Which country is this?','どの国でしょう？','어느 나라일까요?'],
 askY:['这是哪一年的地图？','What year is this map?','これは何年の地図？','몇 년의 지도일까요?'],
 askC:['{0}在哪里？','Where is {0}?','{0}はどこ？','{0}의 위치는 어디일까요?'],
 spot:['点选地图，再按下方按钮确认','Place a pin, then confirm below','地図に印を置いて下のボタンで決定','위치를 찍고 아래 버튼으로 확정하세요'],
 slide:['拖动标尺选择年份','Slide the ruler to a year','目盛りを動かして年を選択','눈금을 움직여 연도를 고르세요'],
 hint:['排除一半（最高 700 分）','Halve choices (max 700)','選択肢を半分に（上限700点）','보기 절반 지우기 (최대 700점)'],
 cost:['本题最高 700 分','Up to 700 points','上限700点','최대 700점'],
 here:['就选这里','Mark this spot','ここに決定','이곳으로 결정'],
 there:['就猜这年','Choose year','この年に決定','이 연도 선택'],
 back:['返回','Back','戻る','뒤로'],
 home:['回到选题','Quiz menu','モード選択','모드 선택'],
 close:['回到地图','Back to map','地図に戻る','지도로 돌아가기'],
 explore:['自由看图','Explore','地図で見る','지도에서 보기'],
 backGame:['回到本局','Resume','続きへ','계속하기'],
 reset:['复位','Reset','元の位置','초기 위치'],
 next:['下一题','Next','次の問題','다음 문제'],
 share:['同题挑战','Challenge','同じ問題で勝負','같은 문제 도전'],
 localShare:['同题挑战（仅本机）','Challenge on this device','同じ端末で挑戦','이 기기에서 도전'],
 scan:['扫码挑战这五题','Try the same five maps','同じ五問に挑戦','같은 다섯 문제에 도전'],
 beat:['朋友得了 {0} 分','Friend scored {0}','友達の記録 {0}点','친구 점수 {0}점'],
 diff:['领先 {0} 分','You led by {0}','{0}点リード','{0}점 앞섰습니다'],
 behind:['落后 {0} 分','Behind by {0}','{0}点差','{0}점 뒤졌습니다'],
 review:['回看第 {0} 题','Review round {0}','第{0}問を振り返る','{0}번 문제 다시 보기'],
 over:['看成绩','Results','結果を見る','결과 보기'],
 again:['再来一局','Play again','もう一度','다시 하기'],
 leave:['离开本局','Leave game','対戦を退出','나가기'],
 sure:['离开后，这一局就结束了。','Leaving ends the match.','退出すると対戦が終わります。','나가면 대결이 끝납니다.'],
 stay:['继续游戏','Keep playing','続ける','계속하기'],
 d:['{0} 年','{0}','{0}年','{0}년'],
 points:['{0} 分','{0} pts','{0}点','{0}점'],
 delta:['相差 {0} 年','Off by {0} yr','{0}年差','{0}년 차이'],
 km:['相距 {0} 公里','{0} km away','距離 {0} km','거리 {0}km'],
 chosen:['选了{0}','Chose {0}','回答は{0}','선택 {0}'],
 timeJump:['图上年份','Map year','地図の年','지도 연도'],
 win:['你赢了','You win','勝ち','승리'],
 lose:['对方获胜','Your friend wins','相手の勝ち','상대 승리'],
 draw:['平局','Draw','引き分け','무승부'],
 hit:['猜中了','Correct','正解','정답'],
 near:['正中城址','On the spot','ぴったり','정확해요'],
 miss:['猜错了','Incorrect','不正解','오답'],
 guessed:['你选了{0}','You chose {0}','回答は{0}','내 선택 {0}'],
 total:['本局得分','Final score','合計得点','총점'],
 you:['你','You','自分','나'],
 peer:['对方','Friend','相手','상대'],
 watch:['播放变迁','Replay','移り変わり','변천 보기'],
 stopWatch:['停止播放','Stop','停止','멈추기'],
 nearbyEvents:['同时期大事','Nearby events','同時代の出来事','당시의 사건'],
 best:['个人最佳 {0} 分','Personal best  {0}','自己最高 {0}点','최고 기록 {0}점'],
 question:['第 {0} 题','Round {0}','第{0}問','{0}번 문제'],
 timed:['两人同时作答，每题 45 秒，满分 1,000 分。','45 seconds each. Up to 1,000 points per map.','同時に回答。各問45秒、満点は1,000点。','동시에 풀며 문제당 45초, 만점은 1,000점입니다.'],
 newroom:['创建房间','Create room','部屋を作る','방 만들기'],
 enter:['输入六位房间号','Six-digit room code','部屋番号（6桁）','방 번호 6자리'],
 join:['加入房间','Join room','参加する','참가하기'],
 invite:['把房间号或链接发给朋友','Share the code or send an invite','番号かリンクを相手に送ってください','방 번호나 링크를 공유하세요'],
 copy:['复制邀请链接','Copy invite link','招待リンクをコピー','초대 링크 복사'],
 copied:['已复制','Copied','コピーしました','복사됨'],
 room:['房间号','Room','部屋番号','방 번호'],
 local:['本机预览可开两个窗口。两台设备请用“局域网对战”启动。','Use two windows here, or start the LAN launcher for two devices.','同じ端末の別画面で試せます。別端末には LAN 版を使います。','두 창에서 체험하세요. 다른 기기와 대결하려면 LAN 실행기를 사용하세요.'],
 lan:['同一局域网内可扫码加入','Scan to join on the same network','同じネットワークで読み取って参加','같은 네트워크에서 스캔해 참가하세요'],
 linked:['对手已入席','Both players are here','二人そろいました','두 명이 모였습니다'],
 ready:['准备好了','Ready','準備完了','준비 완료'],
 waiting:['等对方准备','Waiting for friend','相手の準備待ち','상대를 기다리는 중'],
 locked:['已作答，等对方交卷','Answer locked. Waiting for friend.','回答済み。相手の回答を待っています','제출 완료, 상대의 답을 기다리는 중'],
 timeout:['时间到','Time’s up','時間切れ','시간 초과'],
 sync:['正在重连','Reconnecting','再接続中','다시 연결 중'],
 retry:['重试','Retry','再試行','다시 시도'],
 left:['对方已离开','Your friend left','相手が退出しました','상대가 나갔습니다'],
 expired:['房间不存在或已过期','Room not found or expired','部屋がないか期限切れです','방이 없거나 만료됐습니다'],
 full:['房间已满','This room is full','満室です','정원이 찼습니다'],
 invalid:['请填写六位房间号','Enter a six-digit code','6桁の番号を入力してください','6자리 번호를 입력하세요'],
 offline:['此处未开通联机。可以先玩单人题。','Multiplayer is unavailable here. Try solo play.','ここでは対戦できません。一人用で遊べます。','여기서는 대결할 수 없습니다. 혼자 즐겨보세요.'],
 busy:['连接暂时中断，请重试','Connection interrupted. Try again.','接続できません。再試行してください','연결이 끊겼습니다. 다시 시도하세요'],
};
const say=(key,...args)=>M.ux.t(...lines[key]).replace(/\{(\d+)\}/g,(_,i)=>args[i]);
const loc=s=>M.tr(s);

// 每个环独立差分。复原的点集同时用于题签、结算小图和地图揭晓的描边。
function decodeOutline(encoded){
  let i=0;
  const abc='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  const read=()=>{
    let n=0,m=1,k;
    do{k=abc.indexOf(encoded[i++]);if(k<0||m>1e6)throw Error('outline');n+=(k&31)*m;m*=32}while(k&32);
    return n&1?-(n+1)/2:n/2;
  };
  const rings=[];let path='',w=0,h=0;
  while(i<encoded.length){
    const n=read(),points=[];let x=0,y=0;
    for(let j=0;j<n;j++){
      x+=read();y+=read();
      w=Math.max(w,x);h=Math.max(h,y);
      points.push([x,y]);path+=(j?'L':'M')+x+' '+y;
    }
    path+='Z';rings.push(points);
  }
  return {path,w,h,rings};
}


// 难度从选题一直带到分享、房间和分档纪录，单人和双人共用出题规则。
let grade=1,selectedMode='country',scope='all',scopeBack='country',eraFrom='country';
const areaFor=k=>k==='country'?scope:'all';
const gameLabel=m=>m.mode==='country'?say(m.area&&m.area!=='all'?m.area:'localGame'):say(m.mode);
const subject=q=>q.order?say('order'):q.era?say('era'):q.k==='country'?say(q.region):say(q.k);
const caption=c=>typeof c==='number'?say('d',c):loc(c);
const localQuestion=key=>({ming:'askProvince',lowlands:'askCounty',korea:'askDo',han:'askHan',italy:'askRealm',empire:'askRealm',danube:'askRealm'}[key]||'ask');
const clueLine=q=>q.clue?say(q.clue[0],loc(q.clue[1])):'';
const geoTitle=(id)=>loc(catalog[id][7]||catalog[id][0]);
function pickScope(from){
  scopeBack=from;
  const pane=frame(say('chooseScope'),'areas');
  const list=E('div','aq-area-list');
  for(const code of ['all',...rules.areas]){
    const ids=catalog.flatMap((r,i)=>r[2]&&r[3]===code?[i]:[]);
    const b=button('',()=>{scope=code;returnToScope()},'aq-area');
    b.dataset.scope=code;b.setAttribute('aria-pressed',String(code===scope));
    const mini=ids.length?silhouette(ids[code==='han'?2:0],true):art('country');
    b.append(mini,E('span','',say(code)),E('small','',ids.length||catalog.filter(r=>r[2]).length));list.append(b);
  }
  pane.append(list);globe();
}
function returnToScope(){if(scopeBack==='duel')setup();else levels('country')}
function scopeBar(from){
  const item=button('',()=>pickScope(from),'aq-scope');
  item.append(E('span','',say('scope')),E('b','',say(scope)));
  return item;
}
function outlineModes(k){
  if(k!=='era'&&k!=='order')eraFrom=k;
  const tabs=E('div','aq-format');
  for(const t of [eraFrom,'era','order']){
    const b=button(say(t==='country'?'localGame':t==='year'?'worldGame':t),()=>{if(t!==k)levels(t)},'aq-mode');
    b.setAttribute('aria-pressed',String(t===k));tabs.append(b);
  }
  return tabs;
}
const levelName=n=>say('level'+n);
const recordKey=(k,n,zone=areaFor(k))=>k==='country'?'atlas-best-v3-'+k+'-'+zone+'-'+n:(k==='era'?'atlas-best-v3-':'atlas-best-v2-')+k+'-'+n;
const getBest=(k,n)=>{try{return Math.max(0,Math.min(5000,Number(localStorage.getItem(recordKey(k,n)))||0))}catch{return 0}};
function levels(k){
  selectedMode=k;match=null;
  const pane=frame(say(k),'levels');
  if(['country','era','year','order'].includes(k)){
    pane.append(outlineModes(k));
    if(k==='country')pane.append(scopeBar(k));
    else if(k==='era')pane.append(E('p','aq-desc',say('eraIntro')));
    else if(k==='order')pane.append(E('p','aq-desc',say('orderIntro')));
  }else if(k==='mix')pane.append(todayButton(),E('p','aq-desc',say('mixIntro')));
  else pane.append(E('p','aq-desc',say('levelIntro')));
  const list=E('div','aq-list aq-levels');
  if(k==='year'){
    const dailyBtn=button(say('daily'),openDaily,'soft aq-daily');
    dailyBtn.prepend(art('year'));pane.append(dailyBtn);
  }
  for(const n of [1,2,3]){
    const b=button('',()=>{M.uisfx?.play('tick');solo(k,0,undefined,n)},'aq-tab');
    b.dataset.level=n;b.setAttribute('aria-label',levelName(n));
    const mark=E('i','aq-stars');mark.setAttribute('aria-hidden','true');
    for(let j=1;j<=3;j++)mark.append(E('i',j<=n?'lit':''));
    const text=E('span'),strong=E('strong','',levelName(n)),best=getBest(k,n);
    if(best)strong.append(E('i','aq-prior',say('best',best)));
    text.append(strong,E('small','',say(k+n)));b.append(mark,text);list.append(b);
  }
  pane.append(list);globe();
}
function duelGrades(){
  const picker=E('div','aq-grades'),tabs=E('div','aq-tier-tabs'),note=E('p','aq-sub');
  tabs.setAttribute('role','group');tabs.setAttribute('aria-label',say('difficulty'));
  function update(){
    for(const el of tabs.children)el.setAttribute('aria-pressed',String(+el.dataset.level===grade));
    note.textContent=say(mode+grade);
    const region=picker.querySelector('.aq-scope');
    if(mode==='country'&&!region)picker.prepend(scopeBar('duel'));
    else if(mode!=='country')region?.remove();
  }
  for(const n of [1,2,3]){
    const b=button(levelName(n),()=>{grade=n;update()},'aq-mode');
    b.dataset.level=n;tabs.append(b);
  }
  update();picker.append(tabs,note);return {picker,update};
}
const outlineCache=new Map();
function getShape(id){
  if(!outlineCache.has(id))outlineCache.set(id,decodeOutline(shapes[id]));
  return outlineCache.get(id);
}
// 从题图的局部正射投影回到经纬度，再落到共同视角。两个年份共用位置、方向和比例尺。
function geoRings(id){
  const geo=getShape(id);
  if(!geo.coords){
    const [lo,la,,l,t,r,d]=catalog[id][5];
    const rad=Math.PI/180,s=Math.sin(la*rad),c=Math.cos(la*rad),m=Math.max(r-l,d-t)/2000;
    geo.coords=geo.rings.map(ring=>ring.map(([u,v])=>{
      const x=(l+u*m)*rad,y=-(t+v*m)*rad,z=Math.sqrt(Math.max(0,1-x*x-y*y));
      return [lo+Math.atan2(x,c*z-s*y)/rad,Math.asin(c*y+s*z)/rad];
    }));
  }
  return geo.coords;
}
function compareGeometry(ids){
  const rad=Math.PI/180;
  let west=Infinity,east=-Infinity,north=-Infinity,south=Infinity;
  for(const id of ids)for(const ring of geoRings(id))for(const [x,y] of ring){
    west=Math.min(west,x);east=Math.max(east,x);north=Math.max(north,y);south=Math.min(south,y);
  }
  const lo=(west+east)/2,la=(north+south)/2,c=Math.cos(la*rad),s=Math.sin(la*rad);
  let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity;
  const rings=ids.map(id=>geoRings(id).map(ring=>ring.map(([lon,lat])=>{
    const a=(lon-lo)*rad,b=lat*rad;
    const x=Math.cos(b)*Math.sin(a)/rad,y=(s*Math.cos(b)*Math.cos(a)-c*Math.sin(b))/rad;
    left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
    return [x,y];
  })));
  const factor=2000/Math.max(right-left,bottom-top);
  const paths=rings.map(shape=>shape.map(ring=>'M'+ring.map(([x,y])=>Math.round((x-left)*factor)+' '+Math.round((y-top)*factor)).join('L')+'Z').join(''));
  return {paths,path:paths[0],ref:paths[1],w:(right-left)*factor,h:(bottom-top)*factor,frame:[lo,la,Math.max(-left,right,-top,bottom)*1.5]};
}
function silhouette(id,tag=false,reference=null){
  const {path,w,h,ref}=reference==null?getShape(id):compareGeometry([id,reference]);
  const art=E('div',tag?'aq-seal':'aq-outline');
  art.setAttribute('aria-hidden','true');
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox',[-22,-22,w+44,h+44].join(' '));
  if(tag){
    svg.innerHTML='<path fill="#edcf91" fill-rule="evenodd" d="'+path+'"/>';
  }else{
    svg.innerHTML='<defs>'+
      '<path id="aq-outline-d" fill-rule="evenodd" d="'+path+'"/>'+
      '<linearGradient id="aq-earth" x1="0" y1="0" x2="0.38" y2="1"><stop stop-color="#598983"/><stop offset=".44" stop-color="#3b706c"/><stop offset="1" stop-color="#204553"/></linearGradient>'+
      '<pattern id="aq-hatch" patternUnits="userSpaceOnUse" width="19" height="19" patternTransform="rotate(29)"><path d="M0 0V19" stroke="#ffedbf" stroke-width="3" opacity=".32"/></pattern>'+
      '</defs><g stroke-linejoin="round" stroke-linecap="round">'+
      '<use href="#aq-outline-d" fill="none" stroke="#a5c4bb" stroke-width="96" opacity=".048"/>'+
      '<use href="#aq-outline-d" fill="none" stroke="#b6d2c5" stroke-width="51" opacity=".074"/>'+
      '<use href="#aq-outline-d" fill="#10202d" stroke="#142634" stroke-width="27"/>'+
      '<use href="#aq-outline-d" fill="url(#aq-earth)" stroke="#c99548" stroke-width="11"/>'+
      '<use href="#aq-outline-d" fill="url(#aq-hatch)" stroke="#ffdf96" stroke-width="6"/>'+
      '</g>';
  }
  if(ref){
    const line=document.createElementNS('http://www.w3.org/2000/svg','path');
    line.setAttribute('d',ref);line.setAttribute('class','aq-reference');svg.append(line);
  }
  art.append(svg);return art;
}
function showShape(b){
  const sky=E('div','aq-sky'),disc=E('div','aq-disc');
  sky.setAttribute('aria-hidden','true');
  // 经纬网只作底纹。朝北，不画海岸参照，也不使用答案国的底图颜色。
  let marks='',grid='';
  for(let i=0;i<120;i++){
    marks+='<path transform="rotate('+(i*3)+')" d="M0 -450v'+(i%10?i%5?6:12:21)+'"/>';
  }
  for(let i=1;i<=4;i++){
    grid+='<ellipse rx="'+(436*Math.sin(i*Math.PI/10)).toFixed(1)+'" ry="436"/>';
    const y=82*i,x=Math.sqrt(436*436-y*y);
    grid+='<path d="M-'+x+' '+y+'H'+x+'M-'+x+' -'+y+'H'+x+'"/>';
  }
  disc.innerHTML='<svg viewBox="-500 -500 1000 1000" fill="none" aria-hidden="true"><g stroke="#d9c697" stroke-width="1.35"><circle r="456" opacity=".26"/><circle r="436" opacity=".24"/><g opacity=".55">'+marks+'</g><g opacity=".105"><path d="M0 -436V436M-436 0H436"/>'+grid+'</g></g><g fill="#efd099"><path d="M0-475l8 20-8-4-8 4Z"/><path d="M0 462l5-6-5-6-5 6Z"/></g></svg>';
  sky.append(disc,silhouette(b.q.figure,false,b.q.ref));root.prepend(sky);
  b.sky=sky;layoutPlate(b);
  if(window.ResizeObserver){
    b.plateObserver=new ResizeObserver(()=>{if(board===b)layoutPlate(b)});
    for(const el of [root,b.bar,root.querySelector('.aq-top')])b.plateObserver.observe(el);
  }
}
function layoutPlate(b){
  if(b.q.order){layoutSequence(b);return}
  const bar=b.bar.offsetHeight,head=root.querySelector('.aq-top'),score=head.querySelector('.aq-score');
  const v=root.clientHeight,w=root.clientWidth;
  const occupied=Math.max(head.querySelector('.aq-info').getBoundingClientRect().bottom,score.getBoundingClientRect().bottom)-root.getBoundingClientRect().top;
  const bottom=v-bar+Math.min(27,bar*.18);
  const top=w<680?occupied+5:w<960?Math.min(occupied,44):26;
  const h=Math.max(55,bottom-top);
  b.sky.style.setProperty('--diameter',Math.round(Math.min(h*1.015,w*.98))+'px');
  b.sky.style.setProperty('--limit',Math.round(Math.min(h*.81,w*.81))+'px');
  b.sky.style.setProperty('--mid',top+h/2+'px');
}
// 将题图的正射投影逆算为经纬度，再用主地图的投影绘制同一条边界。
function traceShape(b,id=b.q.figure,other=null){
  b.traced='';b.viewShape=id;
  const [lo,la]=catalog[id][5],coords=geoRings(id),alt=other==null?null:geoRings(other);
  b.lines.innerHTML='<path class="aq-shadow"/><path class="aq-goldline" fill-rule="evenodd"/>';
  if(alt)b.lines.insertAdjacentHTML('beforeend','<path class="aq-blue-shadow"/><path class="aq-blue-line" fill-rule="evenodd"/>');
  const project=rings=>{
    let path='';
    for(const ring of rings){
      let seg='M',valid=true;
      for(const pt of ring){
        const [x,y,z]=H.xy(...pt);
        if(z<.01||!Number.isFinite(x+y)){valid=false;break}
        seg+=x.toFixed(1)+' '+y.toFixed(1)+' ';
      }
      if(valid)path+=seg+'Z';
    }
    return path;
  };
  b.trace=()=>{
    const signature=H.xy(lo,la).concat(H.xy(lo+1,la+1),M.VW,M.VH).map(n=>n.toFixed(3)).join(',');
    if(b.traced===signature)return;
    b.traced=signature;
    const path=project(coords),second=alt?project(alt):'';
    for(const [i,line] of Array.from(b.lines.children).entries())line.setAttribute('d',i<2?path:second);
  };
}


// 共享正射投影。图上的字母表示题面位置，角上的数字表示玩家选定的次序。
const lettersOf=a=>a.map(i=>countryLetters[i]).join(' → ');
function sequencePicker(b,controls){
  const {q}=b, sky=b.sky=E('div','aq-sky aq-sequence');
  const charts=E('div','aq-charts'),data=compareGeometry(q.figures);
  root.classList.add('aq-sorting');
  charts.dataset.count=q.figures.length;
  const ids=q.figures.map((_,i)=>countryLetters[i]);
  const read=E('span','aq-arranged');
  read.setAttribute('aria-live','polite');
  const ok=b.ok=button(say('confirmOrder'),()=>answer([...b.steps]),'gold aq-ok');
  const undo=b.undo=button(say('undo'),()=>{
    if(b.locked)return;
    b.steps.pop();paint();keepGame();
  });
  const open=button(say('enlarge'),()=>zoom(b.focusIndex==null?0:null),'aq-link');
  root.querySelector('.aq-tip').append(open);
  const canPlay=()=>board===b&&!b.locked&&(!link||serverTime()>=match.start&&serverTime()<match.end);
  function choose(i){
    if(!canPlay())return;
    const pos=b.steps.indexOf(i);
    if(pos<0)b.steps.push(i);else b.steps.splice(pos,1);
    M.uisfx?.play('tick');paint();keepGame();
  }
  function zoom(i){
    b.focusIndex=i;
    root.querySelector('.aq-tip').firstChild.textContent=(q.region==='europePart'?say(q.region)+'　':'')+say(i==null?'tapOrder':'zoomTip');
    charts.classList.toggle('big',i!=null);
    for(const [j,plate] of b.buttons.entries()){
      plate.classList.toggle('featured',i===j);
      plate.classList.toggle('mini',i!=null&&i!==j);
    }
    open.textContent=say(i==null?'enlarge':'overview');
    open.setAttribute('aria-expanded',String(i!=null));
    layoutSequence(b);
  }
  function paint(){
    for(const [j,plate] of b.buttons.entries()){
      const n=b.steps.indexOf(j);
      plate.lastElementChild.textContent=n<0?'':String(n+1);
      plate.setAttribute('aria-pressed',String(n>=0));
      plate.setAttribute('aria-label',say('chart',ids[j])+(n<0?'':'　'+say('position',n+1)));
    }
    read.replaceChildren();
    for(const [j] of ids.entries()){
      if(j)read.append(E('i','aq-arrow'));
      const ix=b.steps[j];
      const slot=E('b',ix==null?'slot':'',ix==null?' ':ids[ix]);
      if(q.level===1){
        const dates=q.figures.map(id=>catalog[id][1]).sort((a,b)=>a-b);
        slot.append(E('small','aq-slot-year',String(dates[j])));
      }
      read.append(slot);
    }
    undo.disabled=b.locked||!b.steps.length;
    ok.disabled=b.locked||b.steps.length!==ids.length;
  }
  b.steps=[];
  b.paintSteps=paint;
  b.buttons=ids.map((id,i)=>{
    const plate=button('',()=>{if(b.focusIndex!=null&&b.focusIndex!==i){zoom(i);return}choose(i)},'aq-chart');
    const shape=E('span','aq-print');
    const vx=Math.round(data.w/2),vy=Math.round(data.h/2);
    const large=Math.max(data.w,data.h)*.56;
    shape.innerHTML='<svg viewBox="'+[vx-large,vy-large,large*2,large*2].join(' ')+'" aria-hidden="true">'+
      '<g transform="translate('+vx+' '+vy+')" fill="none" stroke="#e2c482" stroke-width="3">'+
      '<circle r="1060" opacity=".24"/><circle r="1022" opacity=".5" stroke-dasharray="2 24.76" stroke-width="23"/>'+
      '<path opacity=".14" d="M-1036 0H1036M0 -1036V1036M-925 380H925M-925 -380H925"/>'+
      '<ellipse rx="556" ry="1008" opacity=".13"/><path d="M0 -1108l-23 56 23-10 23 10Z" fill="#edce8b"/></g>'+
      '<path fill-rule="evenodd" stroke-linejoin="round" stroke="#ffe09a" stroke-width="11" fill="url(#aq-jade)" d="'+data.paths[i]+'"/>'+
      '<path fill-rule="evenodd" fill="url(#aq-engrave)" d="'+data.paths[i]+'"/></svg>';
    plate.append(E('b','aq-id',id),shape,E('i','aq-rank'));
    return plate;
  });
  const inks=E('span','aq-inks');
  inks.innerHTML='<svg width="0" height="0" aria-hidden="true"><defs>'+
    '<linearGradient id="aq-jade" x1="0" y1="0" x2=".25" y2="1"><stop stop-color="#679b8f"/><stop offset=".55" stop-color="#3e7672"/><stop offset="1" stop-color="#204956"/></linearGradient>'+
    '<pattern id="aq-engrave" patternUnits="userSpaceOnUse" width="26" height="26" patternTransform="rotate(29)"><path d="M0 0V26" stroke="#ffedbf" stroke-width="5" opacity=".28"/></pattern></defs></svg>';
  charts.append(...b.buttons);sky.append(inks,charts);
  controls.append(read,undo,ok);
  paint();root.prepend(sky);
}
function layoutSequence(b){
  const rootBox=root.getBoundingClientRect(),v=root.clientHeight,w=root.clientWidth;
  const bottom=el=>el.getBoundingClientRect().bottom-rootBox.top;
  const top=Math.ceil(Math.max(bottom(root.querySelector('.aq-info')),bottom(root.querySelector('.aq-score'))))+6;
  const base=b.bar.firstElementChild.getBoundingClientRect().top-rootBox.top-12;
  const space=Math.max(65,base-top);
  b.sky.style.setProperty('--mid',top+space/2+'px');
  b.sky.style.setProperty('--chart-top',top+'px');
  b.sky.style.setProperty('--chart-height',space+'px');
  const count=b.buttons.length;
  // 竖屏两张图上下排列，四张图排成两行。横屏以同一宽高比比较各排法。
  const columns=count===2?(w<space?1:2):w/space>count*.49?count:2;
  b.sky.style.setProperty('--cols',columns);
  b.sky.style.setProperty('--rows',Math.ceil(count/columns));
  b.sky.style.setProperty('--card-limit',Math.round(w*.92/columns*1.28)+'px');
  b.sky.classList.toggle('stagger',count===3&&columns===2);
}
function observeSequence(b){
  layoutSequence(b);
  if(typeof ResizeObserver!=='undefined'){
    b.plateObserver=new ResizeObserver(()=>{if(board===b)layoutSequence(b)});
    for(const el of [root,b.bar,root.querySelector('.aq-top')])b.plateObserver.observe(el);
  }
}

// 只保存题组号和作答，恢复时按当前题库还原题面。对战在双方交完最后一题后才给出题组号。
const quizStore=new Map(),volatileKeys=new Set(),storePrefix='atlas-practice-1-';
function saved(key,value){
  try{
    if(value!==undefined){
      quizStore.set(key,value);
      if(value===null)localStorage.removeItem(storePrefix+key);
      else localStorage.setItem(storePrefix+key,JSON.stringify(value));
      volatileKeys.delete(key);
      return value;
    }
    if(volatileKeys.has(key))return quizStore.get(key);
    const json=localStorage.getItem(storePrefix+key);
    return json?JSON.parse(json):null;
  }catch{
    if(value!==undefined)volatileKeys.add(key);
    return quizStore.get(key)??null;
  }
}
const gameSize=()=>match.deck?.length||5;
const kindOf=q=>q.order?'order':q.era?'era':q.k;
const needsWork=(q,pt)=>q.order?pt.n!==0:pt.score<700;
const quizRef=(m,i)=>[m.mode,m.seed,m.level,m.area||'all',i];
const keyOf=q=>[kindOf(q),q.level,q.order?[...q.figures].map(i=>catalog[i][1]).sort().join('/'):q.name??q.country??q.chart,q.start||q.year].join(':');
function restoreDeck(ref){
  if(!Array.isArray(ref))return;
  const [k,s,n,zone]=ref;
  if(!rules.modes.includes(k)||!Number.isInteger(s)||s<1||s>=2147483647||
      ![1,2,3].includes(n)||!rules.accepts(k,zone))return;
  return rules.game(k,s,n,zone);
}
function notebook(){
  const raw=saved('book');
  if(!Array.isArray(raw))return [];
  const decks=new Map(),items=[];
  for(const r of raw.slice(0,60)){
    if(!Array.isArray(r?.ref)||!Number.isInteger(r.ref[4])||r.ref[4]<0||r.ref[4]>4)continue;
    const k=r.ref.slice(0,4).join(':');
    if(!decks.has(k))decks.set(k,restoreDeck(r.ref));
    const q=decks.get(k)?.[r.ref[4]];
    if(q&&keyOf(q)===r.id)items.push({ref:r.ref,id:r.id,q});
  }
  return items;
}
function storeBook(list){
  saved('book',list.slice(0,60).map(({ref,id})=>({ref,id})));
}
function recordPractice(items){
  let entries=notebook();
  for(const {q,ref,point} of items){
    const id=keyOf(q);
    entries=entries.filter(x=>x.id!==id);
    if(needsWork(q,point))entries.unshift({id,ref});
  }
  storeBook(entries);
}
function practice(entries){
  const batch=entries.slice(0,5);
  if(!batch.length)return showNotebook();
  match={mode:'review',area:'all',i:0,deck:batch.map(x=>x.q),refs:batch.map(x=>x.ref),log:[],practice:true};
  ask(match.deck[0]);
}
function showNotebook(filter='all'){
  match=null;
  const pane=frame(say('reviewBook'),'book'),items=notebook();
  globe();
  if(!items.length){
    pane.append(E('p','aq-desc',say('emptyBook')),button(say('tryMix'),()=>levels('mix'),'gold'));
    return;
  }
  const allKinds=['country','era','order','city','turn','year'].filter(k=>items.some(x=>kindOf(x.q)===k));
  if(!allKinds.includes(filter))filter='all';
  const filtered=items.filter(x=>filter==='all'||kindOf(x.q)===filter);
  pane.append(E('p','aq-desc',say('bookIntro')));
  if(allKinds.length>1){
    const tabs=E('div','aq-filters');
    for(const k of ['all',...allKinds]){
      const tab=button(say(k==='all'?'every':k==='country'?'localGame':k),()=>showNotebook(k),'aq-mode');
      tab.setAttribute('aria-pressed',String(k===filter));tabs.append(tab);
    }
    pane.append(tabs);
  }
  const list=E('div','aq-book-list');
  for(const item of filtered){
    const {q,id}=item;
    const row=E('div','aq-book-row'),go=button('',()=>practice([item]),'aq-item');
    const label=q.order?loc(q.country):q.era?say('era'):q.k==='country'?say(q.region):q.k==='year'?say('year'):loc(q.name);
    const note=q.k==='country'&&!q.order&&!q.era?say('localGame'):q.k==='year'?(q.lo+' – '+q.hi):subject(q);
    const text=E('span','',label);
    text.append(E('small','',note+'　'+levelName(q.level)));
    go.append(q.k==='country'?silhouette(q.order?q.figures[0]:q.figure,true):art(q.k),text);
    go.setAttribute('aria-label',say('practiceOne',label));
    const remove=button(say('remove'),()=>{storeBook(notebook().filter(x=>x.id!==id));showNotebook(filter)},'aq-forget');
    remove.setAttribute('aria-label',say('remove')+' '+label);
    row.append(go,remove);list.append(row);
  }
  pane.append(button(say('startReview',Math.min(5,filtered.length)),()=>practice(filtered),'gold aq-create'),list);
}
function todayCode(){
  const day=Math.floor((Date.now()+8*3600000)/86400000);
  return ((day*104729+15711722)%2147483646)+1;
}
function storedGame(key){
  const s=saved(key);
  if(!s||!Array.isArray(s.plays)||s.plays.length>5||!Number.isInteger(s.i)||s.i<0||s.i>4||
    ![s.i,s.i+1].includes(s.plays.length))return;
  const deck=restoreDeck(s.ref);
  if(!deck)return;
  const [mode,seed,level,area]=s.ref;
  if(key==='today'&&(mode!=='mix'||level!==2||seed!==todayCode()))return;
  const log=[];
  for(const [i,play] of s.plays.entries()){
    const q=deck[i];
    if(!play||!rules.valid(q,play.a)||keyOf(q)!==play.id)return;
    const hint=!!play.hint;
    log.push({q,hint,points:[rules.judge(q,play.a,hint)]});
  }
  const foe=Number.isInteger(s.foe)&&s.foe>=0&&s.foe<=5000?s.foe:undefined;
  const draft=s.draft?.id===keyOf(deck[s.i])?s.draft:null;
  return {mode,seed,level,area,deck,i:s.i,log,foe,today:key==='today',usedHelp:!!s.usedHelp,draft};
}
function currentDraft(){
  if(!board||page!=='ask'||board.locked)return null;
  const {q,steps,marked,picked}=board;
  return {id:keyOf(q),steps,marked,picked};
}
function restoreDraft(d){
  const b=board,q=b.q;
  if(!d||d.id!==keyOf(q))return;
  if(q.order&&Array.isArray(d.steps)&&new Set(d.steps).size===d.steps.length&&
     d.steps.every(v=>Number.isInteger(v)&&v>=0&&v<q.figures.length)){
    b.steps=[...d.steps];b.paintSteps();
  }
  if((q.era||q.k==='turn')&&Number.isInteger(d.picked)&&d.picked>=0&&d.picked<q.choices.length&&!b.buttons[d.picked].disabled){
    if(q.era)b.eraStep(d.picked);else b.choose(d.picked);
  }
  if(b.range&&Number.isInteger(d.marked)&&d.marked>=+b.range.min&&d.marked<=+b.range.max){
    b.range.value=d.marked;b.range.oninput();
  }
  if(q.k==='city'&&rules.valid(q,d.marked)){b.marked=d.marked;b.ok.disabled=false;plot()}
}
function keepGame(){
  if(!match||match.practice||match.code||match.restoring)return;
  const key=match.today?'today':'resume';
  if(match.today){
    if(match.seed!==todayCode())return;
    const prev=storedGame('today');
    if(prev&&(prev.log.length>match.log.length||prev.log.length===5))return;
  }
  const plays=match.log.map(({q,points,hint})=>({id:keyOf(q),a:points[0].a,hint:!!hint}));
  if(!match.today&&plays.length===5){
    if(saved(key)?.ref?.[1]===match.seed)saved(key,null);
    return;
  }
  saved(key,{ref:quizRef(match,match.i),i:match.i,plays,foe:match.foe,usedHelp:page==='ask'&&!!board?.hint,draft:currentDraft()});
}
function resumeGame(m){
  match=m;grade=m.level;if(m.mode==='country')scope=m.area;
  if(m.log.length===5)return finish();
  if(m.log.length>m.i)return reveal();
  m.restoring=true;
  try{
    ask(m.deck[m.i]);
    if(m.usedHelp)root.querySelector('.aq-tip .aq-link')?.click();
    restoreDraft(m.draft);
  }finally{m.restoring=false}
}
function beginToday(){
  const progress=storedGame('today');
  if(progress)return resumeGame(progress);
  solo('mix',todayCode(),undefined,2,true);
  keepGame();
}
function todayButton(){
  const current=storedGame('today'),done=current?.log.length||0;
  const b=button('',beginToday,'aq-today');
  b.append(art('year'),E('span','',say('todayFive')),E('b','',done===5?say('points',current.log.reduce((v,r)=>v+r.points[0].score,0)):done?done+' / 5':say('level2')));
  return b;
}
function learningTools(sheet){
  const tray=E('div','aq-tools'),ongoing=storedGame('resume'),n=notebook().length;
  const today=button(say('todayFive'),beginToday,'aq-shortcut');
  const book=button(say('reviewBook'),()=>showNotebook(),'aq-shortcut');
  if(n)book.append(E('b','',n));
  tray.append(today,book);
  if(ongoing){
    const pick=button(say('resumeGame'),()=>resumeGame(ongoing),'aq-shortcut');
    pick.title=gameLabel(ongoing)+'　'+say('question',ongoing.i+1);pick.append(E('b','',(ongoing.i+1)+'/5'));
    tray.append(pick);
  }
  sheet.append(tray);
}
function retryItems(){
  const pool=notebook();
  return match.log.flatMap(({q,points})=>needsWork(q,points[0])?pool.filter(x=>keyOf(x.q)===keyOf(q)):[]);
}

function isMirrorGame(){return location.origin==='https://miniso7892-dotcom.github.io' && location.pathname.startsWith('/liangdu-jiashen/')}
const rules=AtlasRules(places,years,catalog);
const stage=M.$('stage'), body=document.body, cut=(v,a,b)=>Math.max(a,Math.min(b,v));
const none=()=>{}, wait=ms=>new Promise(ok=>setTimeout(ok,ms));
const E=(tag,c='',text='')=>{const e=document.createElement(tag);if(c)e.className=c;if(text!=='')e.textContent=text;return e};
function button(text,fn,c='soft') {
  const b=E('button',c,text);b.type='button';b.onclick=fn;return b;
}
function art(id){
  const a=E('span');
  a.innerHTML='<svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="#e5c887" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round">'+icons[id]+'</svg>';
  return a.firstChild;
}
const icons={
  mix:'<circle cx="24" cy="24" r="16"/><ellipse cx="24" cy="24" rx="8" ry="16"/><path d="M8 24h32M11 15q13 6 26 0M11 33q13-6 26 0M24 2v6m0 32v6M2 24h6m32 0h6"/><path d="m36 4 1.7 5.3L43 11l-5.3 1.7L36 18l-1.7-5.3L29 11l5.3-1.7Z" fill="#132335"/>',
  country:'<path d="M4 11l13-6 14 6 13-6v32l-13 6-14-6-13 6ZM17 5v32m14 6V11"/><path d="M4 29l6-3 2-6 6 2 5-4 1 6 7 3 5-5 8-2M10 39l2-6 7-3 6 3 1 7" stroke-width="1.3"/><circle cx="36" cy="15" r="2" fill="#f5dca0"/>',
  year:'<path d="M8 5h32M8 43h32M11 8h26M11 40h26M14 8c0 11 8 12 8 16s-8 5-8 16M34 8c0 11-8 12-8 16s8 5 8 16"/><path d="M17 14h14l-7 7ZM16 39l8-7 8 7Z" fill="#dfbc72" stroke="none"/><path d="M24 26v4" stroke-dasharray="1 2"/>',
  city:'<circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="14" stroke-width="1" stroke-dasharray="1 4"/><path d="M24 2l4 18 18 4-18 4-4 18-4-18-18-4 18-4Z"/><path d="M24 2v22l4-4Zm22 22H24l4 4ZM24 46V24l-4 4ZM2 24h22l-4-4Z" stroke="none" fill="#efd198"/><path d="M10 10l7 7m14 14 7 7M10 38l7-7m14-14 7-7"/>',
  turn:'<path d="M9 44V6m-4 38h10M9 7c11-9 18 7 32 0l-5 9 5 7c-12 7-21-8-32 0M9 12c9-8 19 5 29 0"/><circle cx="9" cy="4" r="2" fill="#f5dca0"/><path d="M16 30h23l-5-5m5 12H16l5 5"/>',
  duel:'<path d="M5 6l36 36M43 6 7 42M6 10l12 12C10 24 14 30 3 33l2-8-3-1q6-6 4-14ZM42 10 30 22c8 2 4 8 15 11l-2-8 3-1q-6-6-4-14Z"/><path d="M11 16 6 27m31-11 5 11M8 4 3 9m37-5 5 5"/>'
};
const root=E('section');root.id='atlas-quiz';root.dataset.raw='';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.tabIndex=-1;
const xBtn=button('',back,'aq-x');
xBtn.innerHTML='<svg width="18" height="18" aria-hidden="true" viewBox="0 0 18 18"><path d="M3 3l12 12M3 15L15 3" stroke="currentColor" stroke-width="1.6"/></svg>';
M.ban.fix.push('aq-info','aq-score','aq-bar','aq-target','aq-close','aq-story');
xBtn.id='aq-close';
const notice=E('p','aq-status');notice.setAttribute('role','status');
// 自由看图暂存本页的单人题解，不把联机资料写入存档。
let pausedGame=null,restoreMap,offResumeLang;
function quizEntry(){
  for(const b of document.querySelectorAll('#caibtn,#m-cai')){
    b.textContent=say(pausedGame?'backGame':'title');
  }
}
let active=false,page='',prev,bookmark,release,offs=[],veil='none',version=0,returnFocus;
let match=null,link=null,timer,poll,seq=0,netBusy=false,mode='mix';
let board=null,sizeTimer,locationBefore,confirming=false,requestOp='',queued=null;
const total=(which=0)=>match.log.reduce((v,r)=>v+(r.points[which]?.score||0),0);
const local=()=>['127.0.0.1','localhost','[::1]'].includes(location.hostname);
const lan=()=>/^http:$/.test(location.protocol)&&!local();
const localKey=code=>'atlas-seat-'+code;
const session=(key,value)=>{try{if(value!==undefined)sessionStorage.setItem(localKey(key),value);return sessionStorage.getItem(localKey(key))}catch{return null}};
const short=()=>M.VW<680;
const mapAt=(d,p,fast=true)=>H.go({d:d+.625,p,w:'world',l:'map'},{fast,card:false});
const originalVeil=M.mode.veil;
M.mode.veil=(lo,la,name)=>{
  if(active){
    if(veil==='all'||veil==='cities'&&!name)return true;
    // 给金圈、城名和旗号让出位置。按屏幕像素判断，随镜头变化，离开答题即复原。
    const q=board?.q;
    if(name&&page==='result'&&q&&q.k!=='year'&&q.k!=='country'){
      const [x,y]=H.xy(lo,la),[cx,cy]=H.xy(q.x,q.y);
      if(Math.abs(x-cx)<(short()?82:116)&&y>cy-(q.k==='turn'?86:36)&&y<cy+34)return true;
    }
  }
  return originalVeil(lo,la,name);
};
function wipe(next){
  version++;clearInterval(timer);board?.plateObserver?.disconnect();board=null;M.cai.swift=0;
  root.dataset.page=page=next;delete root.dataset.kind;root.className='';notice.textContent='';
  root.replaceChildren(xBtn,notice);
  root.setAttribute('aria-label',say('title'));root.dataset.lang=M.lang();
  xBtn.setAttribute('aria-label',say(page==='menu'?'close':'back'));xBtn.title=xBtn.getAttribute('aria-label');
  root.focus({preventScroll:true});
  body.classList.toggle('atlas-globe',['menu','levels','areas','duel','lobby','final','left','book'].includes(page));
}
function frame(title,key='label'){
  wipe(key==='label'?'menu':key);
  const edge=E('div','aq-edge'),sheet=E('div','aq-leaf');
  const top=E('div','aq-brand',say(key==='label'?'label':'title'));
  const era=E('span','aq-era','1571 — 1722');
  top.append(era);
  const h=E('h2','',title);
  sheet.append(top,h);edge.append(sheet);root.append(edge);
  veil='cities';M.huds?.();M.dirty();
  return sheet;
}
function globe(){
  const p=short()?[79,32,46]:[71,28,Math.max(47,Math.min(58,54*M.VH/(M.VW*.57)))];
  mapAt(1641,p);M.dirty();
}
function landing(){
  match=null;const sheet=frame(say('title'));
  const list=E('div','aq-list');
  for(const k of ['country','year','city','turn','mix','duel']){
    const b=button('',()=>{M.uisfx?.play('tick');if(k==='duel')setup();else levels(k)},'aq-tab');
    b.dataset.choice=k;b.setAttribute('aria-label',say(k));
    let icon=art(k);
    const text=E('span');
    text.append(E('strong','',say(k)),E('small','',say(k+'L')));
    b.append(icon,text);list.append(b);
  }
  sheet.append(list);learningTools(sheet);globe();
}
async function openDaily(){
  if(!active)return;
  await exit(true);
  daily.open();
}
async function enter(opts={}){
  if(active)drop();
  if(daily.on())daily.drop();
  const resume=!opts.room&&!opts.play&&pausedGame;
  if(pausedGame){pausedGame=null;offResumeLang?.();offResumeLang=null;quizEntry()}
  active=true;prev=resume?.prev||H.view();bookmark=resume?.bookmark||M.rememberReading();returnFocus=resume?.returnFocus||document.activeElement;
  restoreMap=resume?.restoreMap||M.film.rememberMap();
  scope=rules.areas.includes(opts.area)?opts.area:'all';eraFrom='country';
  locationBefore=location.hash.startsWith('#hd=cai')?'':location.hash;
  stage.append(root);body.classList.add('caing');
  release=H.hide({year:1,news:1,people:1,ships:1,war:1,music:1,title:1,ui:1});
  offs=[H.onDraw(plot),H.onLang(()=>{if(page==='menu')landing();else if(page==='levels')levels(selectedMode);else if(page==='areas')pickScope(scopeBack);else if(page==='duel')setup();else if(page==='book')showNotebook()})];
  if(resume){
    ({match,grade,scope,eraFrom,mode,selectedMode,scopeBack,locationBefore}=resume);
    M.play(false);reveal(resume.review,resume.view);return;
  }
  if(opts.play==='duel'||opts.room){
    globe();setup(opts.room);
    if(opts.room&&opts.resume&&session(opts.room))connect(opts.room,true);
  }else if(opts.play==='today')beginToday();
  else if(opts.play==='review')showNotebook();
  else if(rules.modes.includes(opts.play)){
    if(opts.level||opts.seed)solo(opts.play,opts.seed,opts.foe,opts.level||2);
    else levels(opts.play);
  }
  else landing();
}
function stopRoom(tell){
  clearTimeout(poll);seq++;netBusy=false;queued=null;
  if(link?.code&&tell)post(link,'leave').catch(none);
  if(link&&location.hash.startsWith('#hd=cai'))history.replaceState(null,'',location.pathname+location.search+(locationBefore||'#hd=cai&play=home'));
  link=null;
}
function drop(){
  if(!active)return;
  active=false;version++;confirming=false;clearInterval(timer);clearTimeout(sizeTimer);
  stopRoom(false);H.share.close();board?.plateObserver?.disconnect();board=null;M.cai.swift=0;offs.forEach(f=>f());offs=[];
  root.remove();body.classList.remove('caing','atlas-globe');release?.();release=null;
  M.dirty();
}
async function exit(restore=true,doLeave=true){
  if(!active)return;
  const view=prev,b=bookmark,focus=returnFocus;
  stopRoom(doLeave);drop();const v=version;
  if(restore&&view){await H.go(view,{fast:true,card:false});if(v===version){restoreMap?.();b?.();focus?.focus?.({preventScroll:true})}}
}
function back(){
  if(confirming){root.querySelector('.aq-confirm')?.remove();confirming=false;root.focus();return}
  if(page==='menu')return exit();
  if(page==='areas')return returnToScope();
  if(board?.review)return finish();
  if(!link&&match?.practice)return showNotebook();
  if(page==='ask'&&!link&&!match?.code)return match.today?landing():levels(match.mode);
  if(link&&match?.paired&&['play','lobby','result'].includes(match.phase)){
    const dlg=E('div','aq-confirm'),card=E('div','aq-card'),stay=button(say('stay'),back,'gold');
    confirming=true;
    card.append(E('p','',say('sure')),stay,button(say('leave'),()=>{confirming=false;stopRoom(true);landing()}));
    dlg.append(card);root.append(dlg);stay.focus();return;
  }
  stopRoom(true);landing();
}
function solo(k,seed,foe,level=grade,today=false){
  grade=level;
  seed=seed||1+Math.floor(rules.random()*2147483646);
  const area=areaFor(k);
  match={mode:k,i:0,deck:rules.game(k,seed,level,area),level,area,log:[],seed,foe,today};
  ask(match.deck[0]);
}
function answer(a){
  if(!board||board.locked||page!=='ask'||!rules.valid(board.q,a))return;
  if(link){
    if(serverTime()<match.start||serverTime()>=match.end)return;
    board.locked=true;
    send('answer',{a});return;
  }
  const q=board.q;
  board.locked=true;
  const point=rules.judge(q,a,board.hint);
  match.log.push({q,points:[point],hint:board.hint});
  recordPractice([{q,point,ref:match.refs?.[match.i]||quizRef(match,match.i)}]);
  keepGame();
  reveal();
}
function goNext(){
  if(link){if(match.phase==='final')return finish();return send('ready')}
  if(match.i===gameSize()-1)finish();else {ask(match.deck[++match.i]);keepGame()}
}
function statusLine(q){
  const head=E('div','aq-top'),intro=E('div','aq-info'),line=E('p','aq-count');
  line.append(E('span','',subject(q)),E('span','',say('question',match.i+1)+' / '+gameSize()));
  line.append(E('span','aq-tier',levelName(q.level)));
  if(q.k==='city')line.append(E('b','',say('d',q.year)));
  if(q.k==='turn')line.append(E('b','',say('d',q.start)+'　'+loc(q.prior)));
  const title=E('h2','',q.order?say('askOrder',loc(q.country)):q.era?say('askEra'):q.k==='country'?say(localQuestion(q.region)):say({city:'askC',year:'askY',turn:'take'}[q.k],loc(q.name||'')));
  const sub=E('p','aq-tip');
  if(q.order)sub.textContent=(q.region==='europePart'?say(q.region)+'　':'')+say('tapOrder');
  else if(q.era)sub.setAttribute('aria-live','polite');
  else if(q.k==='country'){
    const note=()=>[q.level<3||board?.hint?say('d',q.year):'',q.level===1||board?.hint?clueLine(q):''].filter(Boolean).join('　');
    sub.textContent=note();
    if(q.level>1&&!link)sub.append(button(say('hint'),()=>{
      if(board?.q!==q||board.locked||board.hint)return;
      board.hint=true;trimChoices(board);keepGame();
      sub.textContent=note()+'　'+say('cost');
      root.focus({preventScroll:true});layoutPlate(board);
    },'aq-link'));
  }else if(q.k==='city'&&q.level===1)sub.textContent=loc(q.clue||q.country)+'　'+say('spot');
  else sub.textContent=say({city:'spot',year:'slide',turn:'halves'}[q.k]);
  intro.append(line,title,sub);head.append(intro);
  intro.id='aq-info';const result=E('div','aq-score');result.id='aq-score';
  if(link){
    const scores=E('span','aq-versus',say('you')+' '+total()+'　');
    scores.append(E('span','blue',say('peer')+' '+total(1)));
    result.append(scores,E('strong','aq-clock'));
  }else {
    result.append(E('span','',say('tally',total())));
    if(match.today||match.practice)result.append(E('small','',say(match.today?'todayFive':'reviewBook')));
    if(Number.isInteger(match.foe))result.append(E('small','',say('beat',match.foe)));
  }
  head.append(result);root.append(head);
}
const countryLetters=['A','B','C','D','E','F'];
function trimChoices(b,dates=false){
  const ref=match.refs?.[match.i];
  for(const index of rules.excluded(b.q,ref?.[1]||match.seed,ref?.[4]??match.i,dates)){
    const opt=b.buttons[index];
    opt.disabled=true;opt.classList.add('aq-excluded');
  }
}
function optionsFor(b,controls,items,choose){
  controls.classList.add('countries');controls.dataset.count=items.length;
  b.buttons=items.map((item,i)=>{
    const opt=button('',()=>choose(i),'aq-answer');opt.dataset.pick=i;
    opt.append(E('i','',countryLetters[i]),E('span','',caption(item)));
    return opt;
  });
  controls.replaceChildren(...b.buttons);
}
// 国名先留在当前题面。点选年份后把两个答案一起提交，换国名也不改变候选年份。
function eraPicker(b,controls){
  const {q}=b,tip=root.querySelector('.aq-tip');
  const live=()=>board===b&&!b.locked&&(!link||serverTime()>=match.start&&serverTime()<match.end);
  const render=b.eraStep=(index=null)=>{
    const dates=index!==null;
    b.picked=index;
    root.classList.toggle('aq-dating',dates);
    const path=E('span','aq-steps');
    const realm=E('span',dates?'':'current',dates?say('guessed',loc(q.choices[index])):say('pickRealm'));
    const year=E('span',dates?'current':'',say('pickDate'));
    if(!dates)realm.append(E('small','',say('points',b.hint?280:400)));
    year.append(E('small','',say('points',b.hint?420:600)));
    path.append(realm,E('i','aq-arrow'),year);
    tip.replaceChildren(path);
    if(dates)tip.append(button(say('change'),()=>{if(live()){render();keepGame()}},'aq-link'));
    if(dates&&q.ref!=null){
      const key=E('span','aq-compare');
      key.append(E('i','aq-key'),say('unknown'),E('i','aq-key dotted'),say('d',catalog[q.ref][1]));
      tip.append(key);
    }
    if(q.level>1&&!link&&!b.hint){
      tip.append(button(say('hint'),()=>{if(live()&&!b.hint){b.hint=true;render(index);keepGame()}},'aq-link aq-help'));
    }
    controls.setAttribute('role','group');controls.setAttribute('aria-label',say(dates?'pickDate':'pickRealm'));
    optionsFor(b,controls,dates?q.dates:q.choices,i=>{
      if(!live())return;
      if(dates)answer([index,q.dates[i]]);
      else {M.uisfx?.play('tick');render(i);keepGame()}
    });
    if(b.hint)trimChoices(b,dates);
    if(b.sky){root.focus({preventScroll:true});layoutPlate(b)}
  };
  render();
}
function yearPicker(b,controls,lo,hi,selected,accept){
  const track=E('div','aq-track'),r=E('input'),ticks=E('div','aq-ticks'),shown=E('output','',selected);
  const step=hi-lo<40?5:hi-lo<=60?10:20;
  r.type='range';r.min=lo;r.max=hi;r.value=selected;r.setAttribute('aria-label',say('slide'));
  r.style.setProperty('--steps',hi-lo);
  for(let i=Math.ceil(lo/step)*step;i<=hi;i+=step){
    const t=E('span','',i);t.style.left=(i-lo)/(hi-lo)*100+'%';ticks.append(t);
  }
  const adjust=step=>{
    const ctl=button(step<0?'−':'+',()=>{
      if(b.locked||board!==b||link&&serverTime()<match.start)return;
      r.value=Number(r.value)+step;r.oninput();
    },'aq-adjust');
    ctl.setAttribute('aria-label',say(step<0?'prevYear':'nextYear'));
    return ctl;
  };
  const counter=E('div','aq-counter'),less=adjust(-1),more=adjust(1);
  counter.append(less,shown,more);shown.setAttribute('aria-live','polite');
  const limits=()=>{less.disabled=b.locked||+r.value<=lo;more.disabled=b.locked||+r.value>=hi};
  r.oninput=()=>{shown.textContent=r.value;b.marked=Number(r.value);limits();M.uisfx?.play('tick')};
  r.onchange=keepGame;
  for(const adjuster of [less,more])adjuster.addEventListener('click',keepGame);
  limits();
  b.marked=selected;
  const ok=b.ok=button(say('there'),()=>answer(accept(b.marked)),'gold aq-ok');
  track.append(r,ticks);controls.replaceChildren(counter,track,ok);b.range=r;
}
function ask(q){
  wipe('ask');veil=q.k==='year'&&q.level!==3?'cities':'all';
  const v=version;root.dataset.kind=q.k;
  const bar=E('div','aq-bar'),controls=E('div','aq-choices');
  statusLine(q);
  bar.id='aq-bar';const b=board={q,bar,locked:false,marked:null,zoom:1,dx:0,dy:0,buttons:[],hint:false};
  if(q.order)sequencePicker(b,controls);
  else if(q.era)eraPicker(b,controls);
  else if(q.k==='country'||q.k==='turn'){
    const turn=q.k==='turn',title=root.querySelector('.aq-info h2'),tip=root.querySelector('.aq-tip');
    if(turn)b.hintLabel=loc(q.name);
    const choose=(i,year=Math.floor((q.start+q.hi)/2))=>{
      if(!turn)return answer(i);
      if(b.locked||link&&serverTime()<match.start)return;
      b.picked=i;
      controls.classList.remove('countries');
      title.textContent=say('when',loc(q.name));
      const redo=button(say('change'),()=>{if(!b.locked){options();keepGame()}},'aq-link');
      tip.replaceChildren(E('span','',loc(q.choices[i])),redo);
      yearPicker(b,controls,q.start+1,q.hi,b.lastYear??year,value=>[i,value]);
      b.range.focus({preventScroll:true});align();plot();keepGame();
    };
    const options=()=>{
      b.lastYear=b.marked;b.marked=null;b.range=null;b.ok=null;b.picked=null;
      if(turn){title.textContent=say('take',loc(q.name));tip.textContent=say('halves')}
      optionsFor(b,controls,q.choices,choose);
      if(b.net){align();plot();root.focus({preventScroll:true})}
    };
    options();if(turn)b.choose=choose;
  }else if(q.k==='city'){
    const ok=b.ok=button(say('here'),()=>{if(b.centered)centerPin(b);answer(b.marked)},'gold aq-ok');
    const aim=button(say('aim'),()=>{
      if(b.locked)return;
      b.centered=!b.centered;
      aim.setAttribute('aria-pressed',String(b.centered));
      aim.textContent=say(b.centered?'tapMode':'aim');
      b.cross.hidden=!b.centered;
      b.net.classList.toggle('placing',!b.centered);
      root.querySelector('.aq-tip').textContent=(q.level===1?loc(q.clue||q.country)+'　':'')+say(b.centered?'aimTip':'spot');
      if(b.centered&&b.marked){
        const [x,y]=H.xy(...b.marked);
        b.dx+=x-M.VW/2;b.dy+=y-M.VH/2;align();
      }
      plot();keepGame();
    },'soft aq-aim');
    aim.setAttribute('aria-pressed','false');
    ok.disabled=true;controls.append(button(say('reset'),resetView,'soft aq-reset'),aim,ok);
  }else yearPicker(b,controls,q.lo,q.hi,Math.floor((q.lo+q.hi)/2),y=>y);
  bar.append(controls);root.append(bar);
  if(q.order)observeSequence(b);
  else if(q.k==='country')showShape(b);
  else {field(b);placeQuestion(b)}
  if(link){
    const cover=b.cover=E('div','aq-countdown');root.append(cover);
    const tick=()=>{
      if(version!==v)return;
      const now=serverTime(),left=Math.ceil((match.start-now)/1000);
      cover.hidden=left<=0;if(left>0)cover.textContent=left;
      const t=Math.max(0,Math.ceil((match.end-now)/1000));
      root.querySelector('.aq-clock').textContent='0:'+String(t).padStart(2,'0');
      if(!t&&!b.locked){b.locked=true;root.querySelector('.aq-tip').textContent=say('timeout');if(!netBusy)send('read')}
    };
    tick();timer=setInterval(tick,200);
    if(match.answered[0])locked();
  }
  M.huds?.();M.dirty();
}
function locked(){
  if(!board||page!=='ask')return;
  const b=board;
  if(b.choose&&!b.range&&Array.isArray(match.mine))b.choose(...match.mine);
  b.locked=true;
  if(b.q.order){
    b.steps=match.mine.slice();b.paintSteps();
  }else if(b.q.era&&Array.isArray(match.mine)){
    if(b.picked!==match.mine[0])b.eraStep(match.mine[0]);
    b.marked=b.q.dates.indexOf(match.mine[1]);
  }else b.marked=b.choose?match.mine[1]:match.mine;
  b.buttons.forEach((btn,i)=>{btn.disabled=true;btn.classList.toggle('chosen',i===b.marked)});
  if(b.ok)b.ok.disabled=true;
  if(b.range){b.range.value=b.marked;b.range.oninput();b.range.disabled=true}
  root.querySelector('.aq-tip').textContent=(b.q.era?say('guessed',loc(b.q.choices[b.picked]))+'　':'')+say('locked');plot();
}
function placeQuestion(b){
  const q=b.q;
  const y=q.k==='year'?1571+years[q.chart][0]:q.k==='turn'?q.start:q.year;
  mapAt(y,q.p).then(()=>{if(board===b){align(true);plot()}});
}
function resetView(){
  if(!board)return;
  board.zoom=1;board.dx=board.dy=0;
  align(false);
}
function align(fast=false){
  const b=board;if(!b)return;
  if(b.sky){layoutPlate(b);return}
  if(b.story&&short()){
    root.style.setProperty('--story',Math.ceil(root.querySelector('.aq-info').getBoundingClientRect().bottom-root.getBoundingClientRect().top+53)+'px');
  }
  const [lo,la,r]=b.frame||b.q.p,h=M.VH-b.bar.offsetHeight+10,w=M.VW;
  const k=.5*Math.min(w,h)/(r*870.7*Math.PI/180)/(M.scale()/M.cam.z);
  const z=(k>.50&&k<.645 ? .645 : k)*b.zoom;
  const xx=M.VW/2,yy=h/2+Math.min(44,h*.055);
  b.dx=cut(b.dx,-w*(b.zoom-.5)*.5,w*(b.zoom-.5)*.5);b.dy=cut(b.dy,-h*(b.zoom-.5)*.5,h*(b.zoom-.5)*.5);
  if(fast)M.look(lo,la,z);
  const [cx,cy]=M.S(M.cam.x,M.cam.y);
  M.goto(lo,la,z,0,cx-xx+b.dx,cy-yy+b.dy);
}
function field(b){
  const net=E('div','aq-map'),layer=E('div','aq-layer');
  const dot=(c,html)=>{const item=E('div','aq-dot '+c);item.innerHTML=html;item.append(E('b'));layer.append(item);return item};
  const arc=document.createElementNS('http://www.w3.org/2000/svg','svg');
  arc.innerHTML='<path class="shade"/><path class="route"/><path class="shade"/><path class="route foe"/>';layer.append(arc);
  b.lines=arc;
  b.target=dot('truth','<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="22" fill="none" stroke="#161c2c" stroke-width="3"/><circle cx="32" cy="32" r="22" fill="none" stroke="#f1d18b" stroke-width="1.6"/><path d="M32 3v12M32 49v12M3 32h12M49 32h12" stroke="#142039" stroke-width="4"/><path d="M32 3v12M32 49v12M3 32h12M49 32h12" stroke="#ffdda0" stroke-width="2"/><circle cx="32" cy="32" r="6" fill="#ffdd8f" stroke="#142039" stroke-width="2"/></svg>');
  b.target.lastElementChild.id='aq-target';
  if(b.q.k==='turn'){
    const q=b.q;
    const mast=E('span','aq-mast');
    const flags=[[q.prior,q.start],...(page==='result'?[[q.country,q.year]]:[])].map(([n,y])=>{
      const id=M.flagOf?.(n,y+.625);
      if(!id)return null;
      const img=E('img');img.alt='';img.onload=()=>img.classList.add('loaded');
      M.flag(img,id)?.catch(none);mast.append(img);
      return img;
    });
    if(flags.every(Boolean)){
      b.target.insertBefore(mast,b.target.lastElementChild);
      b.fly=after=>mast.classList.toggle('new',after);
      b.fly(page==='result');
    }
  }
  const pin='<svg viewBox="0 0 32 48"><path d="M16 46V6h1v40" stroke="#131f30" stroke-width="4"/><path d="M16 46V6" stroke="#f3e6c3" stroke-width="2"/><path d="M16 6Q23 4 32 11L16 20Z" fill="currentColor" stroke="#0b1525" stroke-width="1.3"/><circle cx="16" cy="5" r="2.5" fill="#f4e5be" stroke="#11182c"/></svg>';
  b.pin=dot('pin mine',pin);b.other=dot('pin foe',pin);
  b.net=net;root.prepend(net,layer);plot();
  if(b.q.k==='country'){traceShape(b);return}
  if(page!=='ask')return;
  net.ondblclick=()=>{if(b.q.k!=='city')resetView()};
  if(b.q.k==='city'){
    net.classList.add('placing');
    b.cross=E('i','aq-cross');b.cross.hidden=true;
    b.cross.innerHTML='<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="24"/><path d="M40 2v28m0 20v28M2 40h28m20 0h28"/><circle cx="40" cy="40" r="2.4" fill="#ffe7a6"/></svg>';
    layer.append(b.cross);
  }
  const points=new Map();
  const magnify=(ratio,x,y)=>{
    const z=b.zoom,F=cut(z*ratio,1,3.5),s=F/z;
    const r=net.getBoundingClientRect(),a=x-r.left-M.VW/2,c=y-r.top-(M.VH-b.bar.offsetHeight)*.55;
    b.dx=(a+b.dx)*s-a;b.dy=(c+b.dy)*s-c;b.zoom=F;align();
  };
  net.onwheel=e=>{e.preventDefault();magnify(Math.exp(-cut(e.deltaY,-240,240)*.0018),e.clientX,e.clientY)};
  let dragged=false,ox,oy;
  net.onpointerdown=e=>{
    if(e.button!==0)return;
    dragged=points.size>0;ox=e.clientX;oy=e.clientY;
    net.setPointerCapture(e.pointerId);points.set(e.pointerId,[ox,oy]);
  };
  net.onpointermove=e=>{
    const old=points.get(e.pointerId);if(!old)return;
    const x=e.clientX,y=e.clientY;
    if(!dragged&&Math.hypot(x-ox,y-oy)<6)return;
    dragged=true;
    if(points.size===2){
      const a=[...points].find(([k])=>k!==e.pointerId)[1];
      const before=Math.hypot(old[0]-a[0],old[1]-a[1]);
      if(before>8)magnify(Math.hypot(x-a[0],y-a[1])/before,(x+a[0])/2,(y+a[1])/2);
    }else{b.dx-=x-old[0];b.dy-=y-old[1];align()}
    points.set(e.pointerId,[x,y]);
  };
  net.onpointercancel=net.onlostpointercapture=e=>points.delete(e.pointerId);
  net.onpointerup=e=>{
    if(!points.delete(e.pointerId)||b.locked||b.q.k!=='city')return;
    if(b.centered){keepGame();return}
    if(dragged)return;
    const rect=net.getBoundingClientRect(),v=H.ll(e.clientX-rect.left,e.clientY-rect.top);
    if(v&&rules.valid(b.q,v)){b.marked=v;b.ok.disabled=false;M.uisfx?.play('tick');plot();keepGame()}
  };
}
function centerPin(b){
  const point=H.ll(M.VW/2,M.VH/2);
  b.marked=rules.valid(b.q,point)?point:null;
  b.ok.disabled=!b.marked;
}
function plot(){
  const b=board;if(!b)return;
  const q=b.q,done=page==='result';
  if(q.k==='country'){b.trace?.();return}
  const at=(e,pt,label)=>{
    if(!pt){e.hidden=true;return null}
    const [x,y,z]=H.xy(...pt);e.hidden=z<.18;
    if(e.hidden)return null;
    e.style.transform='translate('+x.toFixed(2)+'px,'+y.toFixed(2)+'px)';
    const text=e.lastElementChild;
    if(text.textContent!==label)text.textContent=label;
    text.classList.toggle('flip',x>M.VW-145);return [x,y];
  };
  const target=at(b.target,b.landmark?.point||(q.k==='turn'||done&&q.k==='city'?[q.x??q.p[0],q.y??q.p[1]]:null),b.landmark?.name||(done?loc(q.name||''):b.hintLabel||''));
  if(b.centered&&!b.locked)centerPin(b);
  if(b.cross)b.cross.hidden=!b.centered||b.locked;
  const p=at(b.pin,q.k==='city'&&(!b.centered||b.locked)?b.marked:null,'');
  const o=at(b.other,q.k==='city'&&done?b.rival:null,'');
  if(done&&q.k==='city'){
    if(!target){for(const line of b.lines.children)line.removeAttribute('d');return}
    const path=v=>v?'M'+v.join(' ')+'Q'+[(target[0]+v[0])/2,(v[1]+target[1])/2-Math.min(75,Math.abs(v[0]-target[0])*.14)].join(' ')+' '+target.join(' '):'';
    const [shade,route,shade2,route2]=b.lines.children;
    const draw=(pin,a,b)=>{
      const d=path(pin);
      if(a.getAttribute('d')!==d){a.setAttribute('d',d);b.setAttribute('d',d)}
    };
    draw(p,shade,route);draw(o,shade2,route2);
  }
}

function outcome(q,point,duel=false){
  if(point.a===null)return say('timeout');
  if(q.order)return lettersOf(point.a);
  if(q.era||q.k==='turn')return loc(q.choices[point.a[0]])+'　'+say('d',point.a[1]);
  if(q.k==='country')return point.n?say(duel?'chosen':'guessed',caption(q.choices[point.a])):say('hit');
  if(q.k==='year')return point.n?say('delta',point.n):say('hit');
  return point.n?say('km',point.n):say('near');
}
function actual(q,year=q.year){
  if(q.k==='turn')return loc(q.name);
  if(q.k==='year')return say('d',year);
  return q.k==='city'?loc(q.name):q.era?geoTitle(q.figure):loc(q.country);
}
// 细尺上的菱形是答案。两人的刻线分列上下，选中同一年仍能辨认。
function scaleResult(bar,q,points) {
  const lo=q.k==='turn'?q.start+1:q.lo,hi=q.hi;
  const strip=E('div','aq-ruler'),axis=E('div','aq-axis');
  strip.setAttribute('aria-hidden','true');
  strip.append(E('i','',lo),axis,E('i','',hi));bar.append(strip);
  axis.style.setProperty('--steps',hi-lo);
  const position=(el,y)=>{el.style.left=cut((y-lo)/(hi-lo),0,1)*100+'%'};
  function mark(c,y){const node=E('i',c);position(node,y);axis.append(node);return node}
  points.forEach(({a},i)=>{if(a!==null)mark(i?'their':'own',q.k==='turn'?a[1]:a)});
  const actual=mark('true',q.year);
  return (y)=>position(actual,y);
}
function readyLabel(){
  const btn=board?.next;
  if(!btn||board.review||!match?.ready||btn.disabled)return;
  if(match.phase==='result'&&match.ready[1]&&!match.ready[0]&&!btn.querySelector('small'))btn.append(E('small','',say('peerReady')));
}
function reveal(index=-1,resumeView=null){
  const review=index>=0,slot=review?index:match.i,duel=!!match.code;
  wipe('result');veil='cities';
  const {q,points}=match.log[slot],you=points[0],them=points[1];
  const bar=E('div','aq-bar'),actions=E('div','aq-actions');
  bar.id='aq-bar';const b=board={q,bar,zoom:1,dx:0,dy:0,marked:you.a,rival:them?.a,locked:true,review,viewYear:q.year};
  root.dataset.kind=q.k;
  if(q.k==='country'&&!q.era&&!q.order)veil='none';
  const stories=q.order?q.sequence.map(j=>{const id=q.figures[j];return [catalog[id][1],q.country,id]}):
    q.era?catalog.flatMap(([c,y],i)=>c===q.country?[[y,c,i]]:[]):null;
  const shared=q.era?compareGeometry(stories.map(v=>v[2])).frame:null;
  if(q.k==='country')b.frame=shared||[q.p[0],q.p[1],Math.max(.98,q.p[2]*1.45)];
  field(b);
  const header=E('div','aq-top'),intro=E('div','aq-info');
  intro.id='aq-info';const lead=E('p','aq-count'),heading=E('h2'),name=E('span','',actual(q));
  const year=E('b','',say('d',q.year));
  lead.append(E('span','',subject(q)),E('span','',say('question',slot+1)+' / '+gameSize()));
  if(q.k!=='year')lead.append(year);
  if(stories){name.textContent=say('datedRealm',q.year,geoTitle(q.figure));year.hidden=true}
  if(q.k==='turn')year.textContent=say('d',q.start)+' → '+say('d',q.year);
  const flag=E('img','aq-flag');flag.alt='';flag.hidden=true;flag.onload=()=>{flag.hidden=false};
  function flagOf(country,y){
    flag.hidden=true;
    const id=M.flagOf?.(country,y+.625);
    if(id)M.flag(flag,id)?.catch(none);
  }
  if(stories){flagOf(catalog[q.figure][7]||q.country,q.year);heading.append(flag)}
  heading.append(name);
  const describe=id=>[catalog[id][7]?geoTitle(id):'',catalog[id][6]?say(catalog[id][6][0],loc(catalog[id][6][1])):''].filter(Boolean).join('　');
  const orderText=()=>say('rightOrder',lettersOf(q.sequence))+(q.region==='europePart'?'　'+say(q.region):'');
  const info=E('p','aq-tip',q.order?orderText():q.era?say(q.region):q.k==='country'?describe(q.figure):q.k==='city'?loc(q.country):'');
  if(q.k==='turn')info.textContent=loc(q.prior)+' → '+loc(q.country);
  if(q.k==='year'&&!duel&&you.a!==null)info.textContent=say('guessed',say('d',you.a));
  intro.append(lead,heading,info);header.append(intro);root.append(header);
  const detail=E('div','aq-earned');
  for(const [i,entry] of points.entries()){
    const row=E('div','aq-row');
    if(duel)row.append(E('b',i?'blue':'white',say(i?'peer':'you')));
    const guess=duel&&q.k==='year'&&entry.a!==null?say('d',entry.a)+'　':'';
    if(q.era&&entry.a!==null){
      row.classList.add('aq-both');
      for(const [label,value] of [[loc(q.choices[entry.a[0]]),entry.realm],[say('d',entry.a[1]),entry.when]]){
        const part=E('span','',label);
        part.append(E('small','aq-parts'+(value?'':' miss'),'+'+value));
        row.append(part);
      }
    }else row.append(E('span','',guess+outcome(q,entry,duel)));
    if(q.order&&entry.a!==null){
      row.classList.add('aq-seq-result');
      if(!duel)row.prepend(E('b','',say('you')));
      row.append(E('small','aq-parts',say('pairs',entry.pairs-entry.n,entry.pairs)));
    }
    if(q.k==='turn'&&entry.a!==null)row.append(E('small','aq-parts',entry.realm+' + '+entry.when));
    row.append(E('strong','',say('points',entry.score)));
    detail.append(row);
  }
  const next=b.next=button(say(review||match.i===gameSize()-1?'over':'next'),review?finish:goNext,'gold');
  const story=stories||q.story;
  let ticket=0,playing=false,playButton,overlay=!!resumeView?.overlay;
  function stopPlay(){
    ticket++;playing=false;M.cai.swift=0;
    if(playButton)playButton.textContent=say('watch');
  }
  // 排序优先比较前一期。断代优先比较误选年份，换到其他年份时以原题作参照。
  function drawPeriod(id){
    const index=stories.findIndex(pt=>pt[2]===id);
    const previous=stories[index>0?index-1:1];
    const anchor=q.order?previous:id!==q.figure?stories.find(pt=>pt[2]===q.figure):
      stories.find(pt=>pt[0]===you.a?.[1]&&you.n)||previous;
    const compare=button(say(overlay?'traceOff':'traceDate',anchor[0]),()=>{
      stopPlay();overlay=!overlay;drawPeriod(id);plot();align(true);M.huds?.();
    },'aq-link aq-overlay-switch');
    compare.setAttribute('aria-pressed',String(overlay));
    info.replaceChildren(E('span','',q.order?orderText():say(q.region)),compare);
    if(overlay)info.append(E('span','aq-overlay-date',say('dottedDate',anchor[0])));
    traceShape(b,id,overlay?anchor[2]:null);
  }
  if(stories)drawPeriod(q.figure);
  if(q.k==='country'&&!stories){
    const alt=you.n&&you.a!==null?catalog.findIndex(([c,y,,r])=>r===q.region&&y===q.year&&c===q.choices[you.a]):-1;
    let compare=false;
    const toggle=button(say(alt>=0?'otherMap':'lookAround'),()=>{
      compare=!compare;
      const [lo,la,r]=catalog[q.figure][5];
      b.frame=compare&&alt>=0?compareGeometry([q.figure,alt]).frame:[lo,la,Math.max(.98,r*1.45)*(compare?2.7:1)];
      if(alt>=0){
        if(compare){
          info.replaceChildren(E('span','aq-truth-label',say('correctArea',actual(q))),E('span','aq-picked-label',say('yourArea',loc(catalog[alt][0]))));
        }else info.textContent=describe(q.figure);
        traceShape(b,q.figure,compare?alt:null);
      }
      toggle.textContent=say(compare?(alt>=0?'correctMap':'focusPlace'):(alt>=0?'otherMap':'lookAround'));
      toggle.setAttribute('aria-pressed',String(compare));align(false);plot();M.uisfx?.play('tick');
    },'soft aq-replay');
    actions.append(toggle);
  }
  if(story?.length>1){
    playButton=button(say('watch'),()=>playing?stopPlay():play(story),'soft aq-replay');actions.append(playButton);
    // 观察年份是题图快照，不能当作政权交替的确切年月。允许在几幅同地地图间来回看。
    b.story=E('div','aq-story');b.story.id='aq-story';b.story.setAttribute('aria-label',say('timeJump'));
    for(const pair of story){
      const label=q.order?countryLetters[q.figures.indexOf(pair[2])]+' '+pair[0]:String(pair[0]);
      const sel=button(label,()=>{
        stopPlay();const current=ticket;M.cai.swift=.45;showYear(pair);
        setTimeout(()=>{if(b===board&&current===ticket)M.cai.swift=0},550);
      },'aq-year');
      sel.dataset.year=pair[0];
      sel.setAttribute('aria-pressed',String(pair[0]===q.year));sel.title=say('d',pair[0])+'　'+(stories?geoTitle(pair[2]):loc(pair[1]));
      if(q.era&&you.a&&you.a[1]===pair[0]&&you.n){sel.classList.add('aq-guessed-date');sel.title+='　'+say('yourPick')}
      b.story.append(sel);
    }
    root.append(b.story);
  }
  if(q.k==='turn')actions.append(button(say('replay'),runTurn));
  if(q.k==='year'){
    if(you.a!==null&&you.n){
      const toggle=b.compareYear=button(say('compareYear'),()=>{
        stopPlay();
        const guessed=b.viewYear===q.year;
        b.viewYear=guessed?you.a:q.year;
        M.seek(M.pAt(b.viewYear+.625));M.dirty();
        name.textContent=say('d',b.viewYear);
        const note=guessed?say('correctArea',say('d',q.year)):say('guessed',say('d',you.a));
        if(b.yearNote)b.yearNote.textContent=note;else info.textContent=note;
        toggle.textContent=say(guessed?'correctMap':'compareYear');
        toggle.setAttribute('aria-pressed',String(guessed));pointer(q.year);
      },'soft aq-replay');
      actions.append(toggle);
    }
    addClues(b,intro);
  }
  if(!duel)actions.append(button(say('explore'),()=>explore({...q,year:b.viewYear,p:q.k==='country'?catalog[b.viewShape][5].slice(0,3):q.p},review?slot:-1,overlay)));
  actions.append(next);bar.append(detail,actions);root.append(bar);
  if(q.k==='city'){
    const marks=[[q.x,q.y],you.a,them?.a].filter(Boolean);
    const x=marks.map(a=>a[0]),y=marks.map(a=>a[1]);
    const lon=(Math.min(...x)+Math.max(...x))/2,lat=(Math.min(...y)+Math.max(...y))/2;
    const span=Math.max((Math.max(...x)-Math.min(...x))*Math.cos(lat*Math.PI/180),(Math.max(...y)-Math.min(...y)));
    b.frame=[lon,lat,Math.max(q.p[2]*.38,span*.96,2.6)];
  }
  function showYear([y,n,id=q.figure]){
    b.viewYear=y;M.seek(M.pAt(y+.625));M.dirty();
    year.textContent=y===q.year?say('d',q.year):say('original',q.year)+'　'+loc(q.country);
    const shown=y===q.year?'':say('d',y)+'　';
    if(q.k==='city')info.textContent=shown+loc(n);
    else{
      b.frame=shared;
      name.textContent=say('datedRealm',y,geoTitle(id));
      year.hidden=q.order||y===q.year;year.textContent=say('original',q.year);
      drawPeriod(id);
      flagOf(catalog[id][7]||n,y);align(true);plot();
    }
    for(const item of b.story.children)item.setAttribute('aria-pressed',String(+item.dataset.year===y));
    M.huds?.();if(short()&&q.k!=='country')align();M.uisfx?.play('tick');
  }
  async function play(path){
    const t=++ticket;
    const live=()=>t===ticket&&board===b;
    playing=true;playButton.textContent=say('stopWatch');
    M.cai.swift=.44;
    const go=showYear;
    for(const pt of path){
      if(!live())return;
      go(pt);
      await wait(M.REDUCED?850:1380);
    }
    if(!live())return;
    if(path.at(-1)[0]!==q.year)go([q.year,q.country]);
    stopPlay();
  }
  const pointer=['year','turn'].includes(q.k)?scaleResult(bar,q,points):none;
  function runTurn(){
    const id=++ticket,begin=performance.now(),span=2100;
    const at=d=>{
      M.seek(M.pAt(d+.625));M.dirty();
      year.textContent=say('d',q.start)+' → '+say('d',Math.floor(d+.0001));
      pointer(d);
      b.fly?.(d>=q.year-.01);
    };
    const tick=t=>{
      if(board!==b||ticket!==id)return;
      const u=cut((t-begin)/span,0,1);
      at(q.start+(q.year-q.start)*u);
      if(u<1)requestAnimationFrame(tick);else M.cai.swift=0;
    };
    if(M.REDUCED){at(q.year);return}
    M.cai.swift=.44;at(q.start);requestAnimationFrame(tick);
  }
  if(resumeView){
    const point=story?.find(p=>p[0]===resumeView.year);
    if(point&&point[0]!==q.year)showYear(point);
    else if(b.compareYear&&resumeView.year===you.a)b.compareYear.click();
    else M.seek(M.pAt(q.year+.625));
  }else if(q.k==='turn'&&!review)runTurn();
  else if(!review&&q.k==='year'&&you.a!==null&&you.n&&!M.REDUCED){
    const start=performance.now(),span=1400,id=ticket;
    const tick=t=>{
      if(board!==b||id!==ticket)return;
      const u=cut((t-start)/span,0,1),y=you.a+(q.year-you.a)*u*u*(3-2*u);
      M.seek(M.pAt(y+.625));pointer(y);name.textContent=say('d',Math.round(y));
      if(u<1)requestAnimationFrame(tick);else M.cai.swift=0;
    };
    M.cai.swift=.4;requestAnimationFrame(tick);
  }else M.seek(M.pAt(q.year+.625));
  M.dirty();align(review||q.k==='country');plot();M.huds?.();setTimeout(()=>{if(b===board){M.huds?.();M.dirty()}},650);
  if(!resumeView)M.uisfx?.play(you.score===1000?'reign1':'seal1');
  if(!review&&link&&match.ready[0])setWaiting(next);
  if(duel&&link)readyLabel();
}
// 和每日一题共用地图的分年归属。选一条线索，在原题视角标出它对应的城市。
function addClues(b,intro){
  const q=b.q;
  const leads=clues({y:q.year,lo:q.p[0],la:q.p[1],r:q.p[2]});
  const panel=E('div','aq-clue-list');
  for(const [i,g] of leads.entries()){
    if(!g)continue;
    const name=cityT(g.c),point=[g.c.lon,g.c.lat];
    const line=button(tx(i?'ca':'cb',{y:g.y,c:name,b:loc(g.n)}),()=>{
      const show=line.getAttribute('aria-pressed')!=='true';
      for(const v of panel.children)v.setAttribute('aria-pressed',String(show&&v===line));
      b.landmark=show?{name,point}:null;plot();
    },'aq-clue');
    line.setAttribute('aria-pressed','false');panel.append(line);
  }
  if(!panel.children.length){
    for(const d of deeds(q.year).l.slice(0,2))panel.append(E('p','aq-clue',say('d',Math.floor(d.d+1e-6))+'　'+loc(d.t)));
    if(!panel.children.length)return;
  }
  const toggle=button(say(leads.some(Boolean)?'mapClue':'nearbyEvents'),()=>{
    panel.hidden=!panel.hidden;
    toggle.setAttribute('aria-expanded',String(!panel.hidden));
    if(panel.hidden){b.landmark=null;for(const v of panel.children)v.setAttribute('aria-pressed','false');plot()}
  },'aq-link aq-see-clues');
  toggle.setAttribute('aria-expanded','false');panel.hidden=true;
  const tip=intro.querySelector('.aq-tip');
  if(tip.textContent){b.yearNote=E('span','',tip.textContent);tip.replaceChildren(b.yearNote)}
  tip.append(toggle);intro.append(panel);
}
async function explore(q,review=-1,overlay=false){
  if(!active||page!=='result'||link||!match||match.code)return;
  const game={match,review,view:{year:q.year,overlay},prev,bookmark,restoreMap,returnFocus,grade,scope,eraFrom,mode,selectedMode,scopeBack,locationBefore};
  await exit(false,false);
  if(active||link)return;
  pausedGame=game;offResumeLang=H.onLang(quizEntry);quizEntry();
  await H.go({d:q.year+.625,w:'world',l:'map',p:q.k==='year'||q.k==='country'?q.p:[q.x,q.y,Math.max(2.5,q.p[2]*.44)]},{fast:false,card:false});
}
function challenge(){
  const {mode,seed,level,today}=match,pts=total(),heading=today?say('todayFive'):gameLabel(match);
  H.share({kind:'cai',obj:{play:mode,s:seed,pts,lv:match.level,...(match.area!=='all'?{area:match.area}:{})},words:false,title:say(local()?'localShare':'share'),file:'jiashen-'+mode+'-'+seed,
    poster:()=>({view:{d:1641.625,p:[71,28,46],w:'world',l:'map'},hide:{year:1,news:1,people:1,ships:1,war:1,music:1,title:1,ui:1},
      big:heading,name:say('points',pts),lines:[say('title')+'　'+levelName(level)],scan:say(local()?'localShare':'scan')})});
}
function finish(){
  const mine=total(),rival=total(1),duel=!!match.code;
  const title=duel?say(mine===rival?'draw':mine>rival?'win':'lose'):say(match.today?'todayFive':match.practice?'reviewDone':'total');
  const sheet=frame(title,'final');globe();
  sheet.querySelector('.aq-era').textContent=match.practice?say('reviewBook'):gameLabel(match)+'　'+levelName(match.level);
  const score=E('div','aq-total');
  score.append(E('b','',mine),E('span','',duel?' ∶ ':' / '),E(duel?'b':'span',duel?'blue':'',duel?rival:gameSize()*1000));
  sheet.append(score);
  const redo=!duel?retryItems():[];
  if(match.practice){
    sheet.append(E('p','aq-desc',say('mastered',gameSize()-redo.length,gameSize())));
  }else if(!duel){
    const key=recordKey(match.mode,match.level,match.area);
    let best=mine;
    try{best=Math.max(mine,Math.min(5000,+localStorage.getItem(key)||0));localStorage.setItem(key,String(best))}catch{}
    const diff=mine-match.foe;
    const rec=E('p','aq-desc',Number.isInteger(match.foe)?say('beat',match.foe)+'　'+(diff?say(diff>0?'diff':'behind',Math.abs(diff)):say('draw')):say('best',best));
    if(mine>=4000&&match.level<3)rec.append(button(say('nextTier',levelName(match.level+1)),()=>solo(match.mode,0,undefined,match.level+1),'aq-link'));
    sheet.append(rec);
  }else{
    const heads=E('div','aq-heads');
    heads.append(E('span','',say('you')),E('span','blue',say('peer')));sheet.append(heads);
  }
  const list=E('div','aq-history');
  match.log.forEach(({q,points},i)=>{
    const row=button('',()=>reveal(i),'aq-item');row.title=say('review',i+1);
    const sub=q.order?lettersOf(q.sequence):q.k==='year'?outcome(q,points[0]):q.k==='country'?say('d',q.year):q.k==='turn'?say('d',q.year)+' '+loc(q.country):outcome(q,points[0]);
    row.append(E('i','',String(i+1).padStart(2,'0')),E('span','',actual(q)),E('small','',sub));
    if(q.k==='country')row.insertBefore(silhouette(q.figure,true),row.children[1]);
    points.forEach((pt,j)=>row.append(E('b',j?'blue':'',pt.score)));list.append(row);
  });
  const again=button(say('again'),()=>link?send('ready'):solo(match.mode,0,undefined,match.level),'gold aq-ready');
  if(link&&match.ready[0])setWaiting(again);
  if(duel&&!link){again.disabled=true;again.textContent=say('left')}
  const actions=E('div','aq-actions');
  if(match.practice){
    actions.append(button(say('home'),landing),button(say('reviewBook'),()=>showNotebook(),redo.length?'soft':'gold'));
    if(redo.length)actions.append(button(say('retryBatch'),()=>practice(redo),'gold'));
  }else{
    actions.append(button(say('home'),back));if(!duel)actions.append(button(say('share'),challenge));
    if(match.today)again.textContent=say('randomMix');
    actions.append(again);
  }
  sheet.append(list,actions);
  if(redo.length&&!match.practice)sheet.append(button(say('retryWrong',redo.length),()=>practice(redo),'aq-repeat'));
  if(duel&&match.log.some(({q,points})=>needsWork(q,points[0])))sheet.append(E('p','aq-sub',say('duelBook')));
}
function setup(code=''){
  const pane=frame(say('duel'),'duel');
  pane.append(E('p','aq-desc',say('timed')));
  const tabs=E('div','aq-pick'),tiers=duelGrades();
  for(const k of ['mix','country','era','order','year','city','turn']){
    const btn=button(say(k),()=>{
      mode=k;tiers.update();for(const i of tabs.children)i.setAttribute('aria-pressed',String(i===btn));
    },'aq-mode');
    if(k==='country')btn.textContent=say('localGame');
    btn.setAttribute('aria-pressed',String(k===mode));tabs.append(btn);
  }
  const join=E('div','aq-join'),input=E('input');
  input.inputMode='numeric';input.autocomplete='off';input.maxLength=6;
  input.placeholder=say('enter');input.setAttribute('aria-label',say('enter'));input.value=code||'';
  input.oninput=()=>{input.value=input.value.replace(/\D/g,'').slice(0,6);notice.textContent=''};
  join.append(input,button(say('join'),()=>connect(input.value)));
  if((location.hostname.endsWith('github.io')&&!isMirrorGame())||location.protocol==='file:'){
    pane.append(E('p','aq-desc',say('offline')));return;
  }
  if(code)pane.append(join);else pane.append(tabs,tiers.picker,button(say('newroom'),()=>connect(),'gold aq-create'),join);
  if(local())pane.append(E('p','aq-sub',say('local')));
}
function lobby(){
  const c=match.code,sheet=frame(say('duel'),'lobby');
  sheet.append(E('p','aq-desc',gameLabel(match)+'　'+levelName(match.level)+'　'+say('room')),E('b','aq-code',c));
  if(match.paired){
    sheet.append(E('p','aq-desc',say('linked')),E('p','aq-desc',say('timed')));
    const ready=button(say('ready'),()=>send('ready'),'gold aq-ready');
    if(match.ready[0])setWaiting(ready);sheet.append(ready);
  }else{
    const url=location.origin+location.pathname+'#hd=cai&r='+c;
    const box=E('div','aq-invite');
    if(!local())box.append(H.qr(url,{size:132,dot:3}));
    const side=E('div'),copy=button(say('copy'),async()=>{
      if(await H.copy(url)){copy.textContent=say('copied');return}
      const text=E('input');text.value=url;text.readOnly=true;side.append(text);text.select();
    });
    side.append(E('p','aq-desc',say(lan()?'lan':'invite')),copy);
    if(local())side.append(E('p','aq-sub',say('local')));
    box.append(side);sheet.append(box);
  }
}
function disconnected(reason){
  stopRoom(false);const sheet=frame(say('duel'),'left');globe();
  sheet.append(E('p','aq-desc',say(reason)),button(say('home'),back,'gold'));
}
const setWaiting=b=>{if(!b)return;b.disabled=true;b.textContent=say('waiting')};
const serverTime=()=>performance.now()+(link?.offset||0);
function roomChanged(s){
  const old=match;match=s;
  if(s.seed&&s.log.length===5&&old?.seed!==s.seed){
    recordPractice(s.log.map(({q,points},i)=>({q,point:points[0],ref:quizRef(s,i)})));
  }
  if(s.mode==='country')scope=s.area||'all';
  if(s.phase==='left'){
    if(page==='final'||(page==='result'&&s.log.length===5)){
      stopRoom(false);const el=root.querySelector('.aq-ready');if(el){el.disabled=true;el.textContent=say('left')}
      if(board?.next){board.next.disabled=false;board.next.textContent=say('over');board.next.onclick=finish}
      return;
    }
    disconnected('left');return;
  }
  if(old?.phase===s.phase&&old.i===s.i&&old.match===s.match&&old.paired===s.paired){
    if(s.phase==='play'&&s.answered[0]&&!old.answered[0])locked();
    if(s.phase==='result'&&s.ready[1]&&!old.ready[1])readyLabel();
    if(s.ready[0]&&!old.ready[0]&&!board?.review)setWaiting(board?.next||root.querySelector('.aq-ready'));
    return;
  }
  if(confirming)back();
  if(s.phase==='lobby')lobby();
  else if(s.phase==='play')ask(s.q);
  else if(s.phase==='result')reveal();
  else if(s.phase==='final'){
    if(page!=='result'||s.i!==4)finish();
    else {board.next.disabled=false;board.next.textContent=say('over')}
  }
}
async function post(room,op,extra={}){
  const data={op,code:room.code,key:room.key,mode,level:grade,area:areaFor(mode),...extra};
  const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),7000);
  try{
    const resp=await fetch(isMirrorGame()?'https://liangdu-jiashen.pages.dev/api/duel':'/api/duel',{method:'POST',headers:{'Content-Type':'application/json','X-Atlas':'1'},
      credentials:'omit',cache:'no-store',body:JSON.stringify(data),signal:ctl.signal,keepalive:op==='leave'});
    const s=await resp.json().catch(()=>({error:'offline'}));
    if(!resp.ok||s.error||!s.phase)throw Error(s.error||'offline');
    return s;
  }finally{clearTimeout(t)}
}
async function connect(code,resume=false){
  if(netBusy)return;
  if(code!==undefined&&!/^[1-9]\d{5}$/.test(code)){notice.textContent=say('invalid');return}
  const key=(resume&&session(code))||Array.from(crypto.getRandomValues(new Uint8Array(16)),s=>s.toString(16).padStart(2,'0')).join('');
  link={key,code};match=null;
  await send(!code?'create':resume?'read':'join');
}
async function send(op,extra={}){
  if(!link)return;
  if(netBusy){if(requestOp==='read'&&op!=='read')queued={op,extra,i:match?.i,phase:match?.phase};return}
  requestOp=op;
  const turn=++seq,t=performance.now(),room=link;
  netBusy=true;clearTimeout(poll);
  const meta=match?{i:match.i,phase:match.phase,match:match.match}:{};
  let s;
  try{s=await post(room,op,{...extra,...meta})}
  catch(e){
    if(turn!==seq)return;
    netBusy=false;
    if(!match){
      link=null;
      if(op==='read')setup(codeFromHash());
      notice.textContent=say(['offline','expired','full','invalid'].includes(e.message)?e.message:'busy');
      return;
    }
    if(['expired','full','offline'].includes(e.message)){disconnected(e.message);return}
    if(e.message==='early'&&op==='answer'){poll=setTimeout(()=>send(op,extra),180);return}
    notice.textContent=say('sync');
    // 对同一题的重复提交只受理第一次。网络恢复后再按原题号补交。
    const todo=queued;queued=null;
    poll=setTimeout(()=>todo?send(todo.op,todo.extra):send(op,extra),1800);return;
  }
  if(turn!==seq)return;
  netBusy=false;notice.textContent='';
  link.offset=s.now-(t+performance.now())/2;
  if(!match){
    link.code=s.code;session(s.code,link.key);
    history.replaceState(null,'','#hd=cai&r='+s.code+'&seat=1');
  }
  roomChanged(s);
  const todo=queued;queued=null;
  if(s.phase==='final'&&page==='result'&&!board?.review&&(op==='ready'||todo?.op==='ready'))finish();
  if(todo&&s.i===todo.i&&s.phase===todo.phase)return send(todo.op,todo.extra);
  if(link)poll=setTimeout(()=>send('read'),s.phase==='play'&&s.answered[0]?720:s.phase==='play'?2400:s.phase==='lobby'&&!s.paired?1600:s.phase==='final'&&!s.ready[0]?4500:1050);
}
const codeFromHash=()=>String(H.read()?.o?.r||'');
function keydown(e){
  if(!active||e.metaKey||e.ctrlKey||e.altKey||/^F\d+/.test(e.key))return;
  const input=e.target.tagName==='INPUT';
  if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();back();return}
  if(e.key==='Tab'){
    const scope=confirming?root.querySelector('.aq-card'):root;
    const all=[...scope.querySelectorAll('button:not(:disabled),input:not(:disabled)')].filter(el=>el.offsetWidth);
    const i=all.indexOf(document.activeElement),dir=e.shiftKey?-1:1;
    all[(i+dir+all.length)%all.length]?.focus();e.preventDefault();e.stopImmediatePropagation();return;
  }
  if(input){
    if(e.key==='Enter'&&!e.repeat&&page==='duel')connect(e.target.value);
    else if(e.key==='Enter'&&!e.repeat&&page==='ask')board?.ok?.click();
    e.stopImmediatePropagation();return;
  }
  if(page==='ask'&&!confirming&&!board.locked){
    if(board.buttons?.length&&!board.range&&/^[1-6a-f]$/i.test(e.key)&&!e.repeat){
      board.buttons[Number(e.key)-1] ? board.buttons[Number(e.key)-1].click() : board.buttons[countryLetters.indexOf(e.key.toUpperCase())]?.click();
    }else if(board.q.order&&e.key==='Backspace'){e.preventDefault();board.undo.click()}
    else if(e.key==='Enter'&&e.target===root&&!e.repeat)board.ok?.click();
  }else if(e.key==='Enter'&&page==='result'&&e.target===root&&!e.repeat)board.next?.click();
  e.stopImmediatePropagation();
}
const mapKey=M.modebar.key;
M.modebar.key=e=>{
  if(active){
    if(M.$('hd-share')?.open){if(e.key==='Escape')H.share.close();e.stopImmediatePropagation();return}
    keydown(e);e.stopImmediatePropagation();
  }else mapKey(e)
};
window.addEventListener('resize',()=>{
  if(!active)return;
  clearTimeout(sizeTimer);sizeTimer=setTimeout(()=>{if(!active||M.$('hd-share')?.open)return;if(board)align();else globe()},145);
});
for(const id of ['ws','ln'])M.$(id)?.addEventListener('webglcontextlost',drop,true);
window.addEventListener('hashchange',()=>{if(active&&!/^#hd=/.test(location.hash))drop()},true);
return {enter,exit,drop,get active(){return active}};

}
const arcade=atlasQuiz(M,H,[["北京",116.4,39.92,1600,"大明",11,1,["大明","日本","朝鲜","琉球","暹罗","缅甸"],[[1600,"大明"],[1666,"大清"]],26],["北京",116.4,39.92,1666,"大清",11,1,["大清","日本","朝鲜","琉球","暹罗","缅甸"],[[1600,"大明"],[1666,"大清"]],26],["南京",118.79,32.06,1636,"大明",11,1,["大明","日本","朝鲜","琉球","暹罗","缅甸"],[[1636,"大明"],[1662,"大清"]],162,[1645,"大清",["大顺","大西","日本","朝鲜","俄罗斯"]]],["南京",118.79,32.06,1662,"大清",11,1,["大清","日本","朝鲜","琉球","暹罗","缅甸"],[[1636,"大明"],[1662,"大清"]],162],["杭州",120.16,30.25,1620,"大明",11,1,["大明","日本","朝鲜","琉球","暹罗","缅甸","后金"],[[1620,"大明"],[1688,"大清"]],153,[1645,"大清",["大顺","大西","日本","朝鲜","俄罗斯"]]],["杭州",120.16,30.25,1688,"大清",11,1,["大清","日本","朝鲜","琉球","暹罗","缅甸"],[[1620,"大明"],[1688,"大清"]],153],["广州",113.26,23.13,1610,"大明",11,1,["大明","日本","朝鲜","琉球","暹罗","缅甸"],[[1610,"大明"],[1665,"大清"]],129],["广州",113.26,23.13,1665,"大清",11,1,["大清","日本","朝鲜","琉球","暹罗","缅甸"],[[1610,"大明"],[1665,"大清"]],129],["汉城",126.98,37.57,1617,"朝鲜",11,1,["大明","日本","朝鲜","琉球","暹罗","缅甸","后金"],[],347],["汉城",126.98,37.57,1684,"朝鲜",11,1,["大清","日本","朝鲜","琉球","暹罗","缅甸"],[],347],["江户",139.75,35.69,1625,"日本",11,1,["大明","日本","朝鲜","琉球","暹罗","缅甸","后金"],[],520],["江户",139.75,35.69,1692,"日本",11,1,["大清","日本","朝鲜","琉球","暹罗","缅甸"],[],520],["京都",135.76,35.02,1618,"日本",11,1,["大明","日本","朝鲜","琉球","暹罗","缅甸","后金"],[],608],["京都",135.76,35.02,1700,"日本",11,1,["大清","日本","朝鲜","琉球","暹罗","缅甸"],[],608],["平壤",125.75,39.03,1629,"朝鲜",8,2,["大明","日本","朝鲜","琉球","暹罗","缅甸","后金"],[],352],["平壤",125.75,39.03,1670,"朝鲜",8,2,["大清","日本","朝鲜","琉球","暹罗","缅甸"],[],352],["釜山",129.05,35.12,1632,"朝鲜",8,2,["大明","日本","朝鲜","琉球","暹罗","缅甸","后金"],[],368],["釜山",129.05,35.12,1690,"朝鲜",8,2,["大清","日本","朝鲜","琉球","暹罗","缅甸"],[],368],["首里",127.75,26.22,1610,"琉球",8,2,["大明","日本","朝鲜","琉球","暹罗","缅甸"],[],371],["首里",127.75,26.22,1680,"琉球",8,2,["大清","日本","朝鲜","琉球","暹罗","缅甸"],[],371],["大坂",135.52,34.69,1635,"日本",8,2,["大明","日本","朝鲜","琉球","暹罗","缅甸","后金"],[],611],["大坂",135.52,34.69,1688,"日本",8,2,["大清","日本","朝鲜","琉球","暹罗","缅甸"],[],611],["长崎",129.88,32.75,1638,"日本",8,2,["大明","大清","日本","朝鲜","琉球","暹罗","缅甸"],[],715],["长崎",129.88,32.75,1670,"日本",8,2,["大清","日本","朝鲜","琉球","暹罗","缅甸"],[],715],["苏州",120.62,31.3,1640,"大明",8,2,["大明","大清","日本","朝鲜","琉球","暹罗","缅甸"],[[1640,"大明"],[1680,"大清"]],165,[1645,"大清",["大顺","大西","日本","朝鲜","俄罗斯"]]],["苏州",120.62,31.3,1680,"大清",8,2,["大清","日本","朝鲜","琉球","暹罗","缅甸"],[[1640,"大明"],[1680,"大清"]],165],["山海关",119.75,40,1632,"大明",8,2,["大明","日本","朝鲜","琉球","暹罗","缅甸","后金"],[[1632,"大明"],[1658,"大清"]],11],["山海关",119.75,40,1658,"大清",8,2,["大清","日本","朝鲜","琉球","暹罗","缅甸"],[[1632,"大明"],[1658,"大清"]],11],["济南",117,36.67,1621,"大明",8,2,["大明","日本","朝鲜","琉球","暹罗","缅甸","后金"],[[1621,"大明"],[1670,"大清"]],36],["济南",117,36.67,1670,"大清",8,2,["大清","日本","朝鲜","琉球","暹罗","缅甸"],[[1621,"大明"],[1670,"大清"]],36],["西安",108.94,34.27,1643,"大明",9,3,["大明","大清","日本","朝鲜","琉球","暹罗","缅甸"],[[1643,"大明"],[1644,"大顺"],[1650,"大清"]],49],["西安",108.94,34.27,1644,"大顺",9,3,["大明","大清","日本","朝鲜","琉球","暹罗","缅甸"],[[1643,"大明"],[1644,"大顺"],[1650,"大清"]],49],["西安",108.94,34.27,1650,"大清",9,3,["大清","日本","朝鲜","琉球","暹罗","缅甸"],[[1643,"大明"],[1644,"大顺"],[1650,"大清"]],49],["成都",104.07,30.66,1642,"大明",9,3,["大明","大清","日本","朝鲜","琉球","暹罗","缅甸"],[[1642,"大明"],[1646,"大西"],[1663,"大清"]],96],["成都",104.07,30.66,1646,"大西",9,3,["大清","日本","朝鲜","琉球","暹罗","缅甸"],[[1642,"大明"],[1646,"大西"],[1663,"大清"]],96],["成都",104.07,30.66,1663,"大清",9,3,["大清","日本","朝鲜","琉球","暹罗","缅甸"],[[1642,"大明"],[1646,"大西"],[1663,"大清"]],96],["南昌",115.89,28.68,1639,"大明",9,3,["大明","大清","日本","朝鲜","琉球","暹罗","缅甸"],[[1639,"大明"],[1660,"大清"]],139],["南昌",115.89,28.68,1660,"大清",9,3,["大清","日本","朝鲜","琉球","暹罗","缅甸"],[[1639,"大明"],[1660,"大清"]],139],["扬州",119.42,32.4,1643,"大明",9,3,["大明","大清","日本","朝鲜","琉球","暹罗","缅甸"],[[1643,"大明"],[1652,"大清"]],164,[1645,"大清",["大顺","大西","日本","朝鲜","俄罗斯"]]],["扬州",119.42,32.4,1652,"大清",9,3,["大清","日本","朝鲜","琉球","暹罗","缅甸"],[[1643,"大明"],[1652,"大清"]],164],["武昌",114.3,30.55,1639,"大明",9,3,["大明","大清","日本","朝鲜","琉球","暹罗","缅甸"],[[1639,"大明"],[1662,"大清"]],77],["武昌",114.3,30.55,1662,"大清",9,3,["大清","日本","朝鲜","琉球","暹罗","缅甸"],[[1639,"大明"],[1662,"大清"]],77],["宁波",121.55,29.87,1641,"大明",9,3,["大明","大清","日本","朝鲜","琉球","暹罗","缅甸"],[[1641,"大明"],[1658,"大清"]],155],["宁波",121.55,29.87,1658,"大清",9,3,["大清","日本","朝鲜","琉球","暹罗","缅甸"],[[1641,"大明"],[1658,"大清"]],155],["沈阳",123.43,41.8,1618,"大明",9,3,["大明","日本","朝鲜","琉球","暹罗","缅甸","后金"],[[1618,"大明"],[1630,"后金"],[1640,"大清"]],2,[1621,"后金",["日本","朝鲜","俄罗斯"]]],["沈阳",123.43,41.8,1630,"后金",9,3,["大明","日本","朝鲜","琉球","暹罗","缅甸","后金"],[[1618,"大明"],[1630,"后金"],[1640,"大清"]],2],["沈阳",123.43,41.8,1640,"大清",9,3,["大明","大清","日本","朝鲜","琉球","暹罗","缅甸"],[[1618,"大明"],[1630,"后金"],[1640,"大清"]],2],["太原",112.55,37.87,1642,"大明",9,3,["大明","大清","日本","朝鲜","琉球","暹罗","缅甸"],[[1642,"大明"],[1644,"大顺"],[1661,"大清"]],45],["太原",112.55,37.87,1644,"大顺",9,3,["大明","大清","日本","朝鲜","琉球","暹罗","缅甸"],[[1642,"大明"],[1644,"大顺"],[1661,"大清"]],45],["太原",112.55,37.87,1661,"大清",9,3,["大清","日本","朝鲜","琉球","暹罗","缅甸"],[[1642,"大明"],[1644,"大顺"],[1661,"大清"]],45],["马尼拉",120.97,14.6,1598,"西班牙",10,1,["西班牙","葡萄牙","荷兰","暹罗","缅甸","亚齐","日本","南掌","英格兰","真腊"],[],3108],["马尼拉",120.97,14.6,1668,"西班牙",10,1,["西班牙","葡萄牙","荷兰","暹罗","缅甸","亚齐","日本","南掌","英格兰","真腊"],[],3108],["阿瑜陀耶",100.57,14.35,1620,"暹罗",10,1,["西班牙","葡萄牙","荷兰","暹罗","缅甸","亚齐","日本","南掌","英格兰","真腊"],[],2911],["阿瑜陀耶",100.57,14.35,1670,"暹罗",10,1,["西班牙","葡萄牙","荷兰","暹罗","缅甸","亚齐","日本","南掌","英格兰","真腊"],[],2911],["巴达维亚",106.83,-6.17,1636,"荷兰",10,1,["西班牙","葡萄牙","荷兰","暹罗","缅甸","亚齐","日本","南掌","英格兰","真腊"],[],3008],["巴达维亚",106.83,-6.17,1690,"荷兰",10,1,["西班牙","葡萄牙","荷兰","暹罗","缅甸","亚齐","日本","南掌","英格兰","真腊"],[],3008],["阿瓦",95.98,21.87,1614,"缅甸",10,1,["西班牙","葡萄牙","荷兰","暹罗","缅甸","亚齐","日本","南掌","英格兰","真腊"],[],2883],["阿瓦",95.98,21.87,1671,"缅甸",10,1,["西班牙","葡萄牙","荷兰","暹罗","缅甸","亚齐","日本","南掌","英格兰","真腊"],[],2883],["亚齐",95.35,5.53,1624,"亚齐",7,2,["西班牙","葡萄牙","荷兰","暹罗","缅甸","亚齐","日本","南掌","英格兰","真腊"],[],2987],["亚齐",95.35,5.53,1691,"亚齐",7,2,["西班牙","葡萄牙","荷兰","暹罗","缅甸","亚齐","日本","南掌","英格兰","真腊"],[],2987],["万象",102.6,17.97,1625,"南掌",7,2,["西班牙","葡萄牙","荷兰","暹罗","缅甸","亚齐","日本","南掌","英格兰","真腊"],[],2930],["万象",102.6,17.97,1670,"南掌",7,2,["西班牙","葡萄牙","荷兰","暹罗","缅甸","亚齐","日本","南掌","英格兰","真腊"],[],2930],["马德拉斯",80.27,13.1,1650,"英格兰",7,2,["西班牙","葡萄牙","荷兰","暹罗","缅甸","亚齐","日本","南掌","真腊"],[],2827],["马德拉斯",80.27,13.1,1680,"英格兰",7,2,["西班牙","葡萄牙","荷兰","暹罗","缅甸","亚齐","日本","南掌","英格兰","真腊"],[],2827],["金边",104.92,11.56,1628,"真腊",7,2,[],[],2939],["金边",104.92,11.56,1699,"真腊",7,2,[],[],2939],["马六甲",102.25,2.2,1633,"葡萄牙",7,3,["葡萄牙","荷兰","英格兰","法兰西","西班牙"],[[1633,"葡萄牙"],[1650,"荷兰"]],2976,[1641,"荷兰",["英格兰","法兰西","西班牙"]]],["马六甲",102.25,2.2,1650,"荷兰",7,3,["葡萄牙","荷兰","法兰西","西班牙"],[[1633,"葡萄牙"],[1650,"荷兰"]],2976],["安汶",128.18,-3.68,1602,"葡萄牙",7,3,["葡萄牙","荷兰","英格兰","法兰西","西班牙"],[[1602,"葡萄牙"],[1610,"荷兰"]],3104,[1605,"荷兰",["英格兰","法兰西","西班牙"]]],["安汶",128.18,-3.68,1610,"荷兰",7,3,["葡萄牙","荷兰","英格兰","法兰西","西班牙"],[[1602,"葡萄牙"],[1610,"荷兰"]],3104],["科伦坡",79.88,6.93,1652,"葡萄牙",7,3,["葡萄牙","荷兰","法兰西","西班牙"],[[1652,"葡萄牙"],[1664,"荷兰"]],2864,[1656,"荷兰",["英格兰","法兰西","西班牙"]]],["科伦坡",79.88,6.93,1664,"荷兰",7,3,["葡萄牙","荷兰","英格兰","法兰西","西班牙"],[[1652,"葡萄牙"],[1664,"荷兰"]],2864],["孟买",72.86,19.05,1655,"葡萄牙",7,3,["葡萄牙","荷兰","法兰西","西班牙"],[[1655,"葡萄牙"],[1684,"英格兰"]],2810,[1665,"英格兰",["荷兰","法兰西","西班牙"]]],["孟买",72.86,19.05,1684,"英格兰",7,3,["葡萄牙","荷兰","英格兰","法兰西","西班牙"],[[1655,"葡萄牙"],[1684,"英格兰"]],2810],["德里",77.21,28.65,1627,"莫卧儿",11,1,["波斯","莫卧儿","奥斯曼","布哈拉","希瓦","俄罗斯"],[],2650],["德里",77.21,28.65,1699,"莫卧儿",11,1,["波斯","莫卧儿","奥斯曼","布哈拉","希瓦","俄罗斯"],[],2650],["阿格拉",78.02,27.18,1595,"莫卧儿",11,1,["波斯","莫卧儿","奥斯曼","布哈拉","希瓦","俄罗斯"],[],2649],["阿格拉",78.02,27.18,1664,"莫卧儿",11,1,["波斯","莫卧儿","奥斯曼","布哈拉","希瓦","俄罗斯"],[],2649],["伊斯法罕",51.67,32.65,1625,"波斯",11,1,["波斯","莫卧儿","奥斯曼","布哈拉","希瓦","俄罗斯"],[],2424],["伊斯法罕",51.67,32.65,1670,"波斯",11,1,["波斯","莫卧儿","奥斯曼","布哈拉","希瓦","俄罗斯"],[],2424],["设拉子",52.53,29.6,1637,"波斯",9,2,["波斯","莫卧儿","奥斯曼","布哈拉","希瓦","俄罗斯"],[],2454],["设拉子",52.53,29.6,1698,"波斯",9,2,["波斯","莫卧儿","奥斯曼","布哈拉","希瓦","俄罗斯"],[],2454],["喀布尔",69.17,34.53,1616,"莫卧儿",9,2,["波斯","莫卧儿","奥斯曼","布哈拉","希瓦","俄罗斯"],[],2722],["喀布尔",69.17,34.53,1670,"莫卧儿",9,2,["波斯","莫卧儿","奥斯曼","布哈拉","希瓦","俄罗斯"],[],2722],["达卡",90.4,23.72,1645,"莫卧儿",9,2,["波斯","莫卧儿","奥斯曼","布哈拉","希瓦","俄罗斯"],[],2674],["达卡",90.4,23.72,1683,"莫卧儿",9,2,["波斯","莫卧儿","奥斯曼","布哈拉","希瓦","俄罗斯"],[],2674],["拉合尔",74.33,31.56,1596,"莫卧儿",9,2,["波斯","莫卧儿","奥斯曼","布哈拉","希瓦","俄罗斯"],[],2710],["拉合尔",74.33,31.56,1690,"莫卧儿",9,2,["波斯","莫卧儿","奥斯曼","布哈拉","希瓦","俄罗斯"],[],2710],["布哈拉",64.42,39.77,1618,"布哈拉",9,2,["波斯","莫卧儿","奥斯曼","布哈拉","希瓦","俄罗斯"],[],2493],["布哈拉",64.42,39.77,1669,"布哈拉",9,2,["波斯","莫卧儿","奥斯曼","布哈拉","希瓦","俄罗斯"],[],2493],["希瓦",60.36,41.38,1625,"希瓦",9,2,["波斯","莫卧儿","奥斯曼","布哈拉","希瓦","俄罗斯"],[],2511],["希瓦",60.36,41.38,1693,"希瓦",9,2,["波斯","莫卧儿","奥斯曼","布哈拉","希瓦","俄罗斯"],[],2511],["坎大哈",65.7,31.6,1590,"波斯",9,3,["波斯","莫卧儿","奥斯曼","布哈拉","希瓦","俄罗斯"],[[1590,"波斯"],[1606,"莫卧儿"],[1630,"波斯"],[1641,"莫卧儿"],[1655,"波斯"]],2488,[1595,"莫卧儿",["奥斯曼","布哈拉","希瓦"]]],["坎大哈",65.7,31.6,1606,"莫卧儿",9,3,["波斯","莫卧儿","奥斯曼","布哈拉","希瓦","俄罗斯"],[[1590,"波斯"],[1606,"莫卧儿"],[1630,"波斯"],[1641,"莫卧儿"],[1655,"波斯"]],2488,[1622,"波斯",["奥斯曼","布哈拉","希瓦"]]],["坎大哈",65.7,31.6,1630,"波斯",9,3,["波斯","莫卧儿","奥斯曼","布哈拉","希瓦","俄罗斯"],[[1590,"波斯"],[1606,"莫卧儿"],[1630,"波斯"],[1641,"莫卧儿"],[1655,"波斯"]],2488,[1638,"莫卧儿",["奥斯曼","布哈拉","希瓦"]]],["坎大哈",65.7,31.6,1641,"莫卧儿",9,3,["波斯","莫卧儿","奥斯曼","布哈拉","希瓦","俄罗斯"],[[1590,"波斯"],[1606,"莫卧儿"],[1630,"波斯"],[1641,"莫卧儿"],[1655,"波斯"]],2488,[1649,"波斯",["奥斯曼","布哈拉","希瓦"]]],["坎大哈",65.7,31.6,1655,"波斯",9,3,["波斯","莫卧儿","奥斯曼","布哈拉","希瓦","俄罗斯"],[[1590,"波斯"],[1606,"莫卧儿"],[1630,"波斯"],[1641,"莫卧儿"],[1655,"波斯"]],2488],["赫拉特",62.2,34.35,1582,"波斯",9,3,["波斯","莫卧儿","奥斯曼","布哈拉","希瓦","俄罗斯"],[[1582,"波斯"],[1592,"布哈拉"],[1609,"波斯"]],2476,[1588,"布哈拉",["莫卧儿","奥斯曼","希瓦"]]],["赫拉特",62.2,34.35,1592,"布哈拉",9,3,["波斯","莫卧儿","奥斯曼","布哈拉","希瓦","俄罗斯"],[[1582,"波斯"],[1592,"布哈拉"],[1609,"波斯"]],2476,[1598,"波斯",["莫卧儿","奥斯曼","希瓦"]]],["赫拉特",62.2,34.35,1609,"波斯",9,3,["波斯","莫卧儿","奥斯曼","布哈拉","希瓦","俄罗斯"],[[1582,"波斯"],[1592,"布哈拉"],[1609,"波斯"]],2476],["大不里士",46.29,38.07,1598,"奥斯曼",9,3,["波斯","莫卧儿","奥斯曼","布哈拉","希瓦","俄罗斯"],[[1598,"奥斯曼"],[1612,"波斯"]],2436],["大不里士",46.29,38.07,1612,"波斯",9,3,["波斯","莫卧儿","奥斯曼","布哈拉","希瓦","俄罗斯"],[[1598,"奥斯曼"],[1612,"波斯"]],2436],["巴格达",44.4,33.33,1612,"奥斯曼",9,3,["波斯","莫卧儿","奥斯曼","布哈拉","希瓦","俄罗斯"],[[1612,"奥斯曼"],[1632,"波斯"],[1648,"奥斯曼"]],2349,[1624,"波斯",["莫卧儿","布哈拉","希瓦"]]],["巴格达",44.4,33.33,1632,"波斯",9,3,["波斯","莫卧儿","奥斯曼","布哈拉","希瓦","俄罗斯"],[[1612,"奥斯曼"],[1632,"波斯"],[1648,"奥斯曼"]],2349],["巴格达",44.4,33.33,1648,"奥斯曼",9,3,["波斯","莫卧儿","奥斯曼","布哈拉","希瓦","俄罗斯"],[[1612,"奥斯曼"],[1632,"波斯"],[1648,"奥斯曼"]],2349],["伊斯坦布尔",28.95,41.05,1601,"奥斯曼",12,1,["法兰西","西班牙","葡萄牙","英格兰","威尼斯","教皇国","奥斯曼","苏格兰","热那亚","托斯卡纳","瑞士","俄罗斯"],[],2115],["伊斯坦布尔",28.95,41.05,1680,"奥斯曼",12,1,["法兰西","西班牙","葡萄牙","英格兰","威尼斯","教皇国","奥斯曼","热那亚","托斯卡纳","瑞士","俄罗斯"],[],2115],["开罗",31.24,30.05,1623,"奥斯曼",12,1,["法兰西","西班牙","葡萄牙","英格兰","威尼斯","教皇国","奥斯曼","热那亚","托斯卡纳","瑞士","俄罗斯"],[],2539],["开罗",31.24,30.05,1688,"奥斯曼",12,1,["法兰西","西班牙","葡萄牙","英格兰","威尼斯","教皇国","奥斯曼","热那亚","托斯卡纳","瑞士","俄罗斯"],[],2539],["巴黎",2.35,48.86,1610,"法兰西",12,1,["法兰西","西班牙","葡萄牙","英格兰","威尼斯","教皇国","奥斯曼","热那亚","托斯卡纳","瑞士","俄罗斯"],[],1387],["巴黎",2.35,48.86,1695,"法兰西",12,1,["法兰西","西班牙","葡萄牙","英格兰","威尼斯","教皇国","奥斯曼","热那亚","托斯卡纳","瑞士","俄罗斯"],[],1387],["伦敦",-0.12,51.51,1600,"英格兰",12,1,["法兰西","西班牙","葡萄牙","英格兰","威尼斯","教皇国","奥斯曼","苏格兰","热那亚","托斯卡纳","瑞士","俄罗斯"],[],1434],["伦敦",-0.12,51.51,1680,"英格兰",12,1,["法兰西","西班牙","葡萄牙","英格兰","威尼斯","教皇国","奥斯曼","热那亚","托斯卡纳","瑞士","俄罗斯"],[],1434],["马德里",-3.7,40.42,1632,"西班牙",12,1,["法兰西","西班牙","葡萄牙","英格兰","威尼斯","教皇国","奥斯曼","热那亚","托斯卡纳","瑞士","俄罗斯"],[],1520],["马德里",-3.7,40.42,1685,"西班牙",12,1,["法兰西","西班牙","葡萄牙","英格兰","威尼斯","教皇国","奥斯曼","热那亚","托斯卡纳","瑞士","俄罗斯"],[],1520],["里斯本",-9.14,38.72,1577,"葡萄牙",12,1,["法兰西","西班牙","葡萄牙","英格兰","威尼斯","教皇国","奥斯曼","苏格兰","热那亚","托斯卡纳","瑞士","俄罗斯"],[],1561],["里斯本",-9.14,38.72,1670,"葡萄牙",12,1,["法兰西","西班牙","葡萄牙","英格兰","威尼斯","教皇国","奥斯曼","热那亚","托斯卡纳","瑞士","俄罗斯"],[],1561],["莫斯科",37.62,55.75,1625,"俄罗斯",12,1,["法兰西","西班牙","葡萄牙","英格兰","威尼斯","教皇国","奥斯曼","热那亚","托斯卡纳","瑞士","俄罗斯"],[],1651],["莫斯科",37.62,55.75,1699,"俄罗斯",12,1,["法兰西","西班牙","葡萄牙","英格兰","威尼斯","教皇国","奥斯曼","热那亚","托斯卡纳","瑞士","俄罗斯"],[],1651],["罗马",12.48,41.9,1630,"教皇国",12,1,["法兰西","西班牙","葡萄牙","英格兰","威尼斯","教皇国","奥斯曼","热那亚","托斯卡纳","瑞士","俄罗斯"],[],1623],["罗马",12.48,41.9,1680,"教皇国",12,1,["法兰西","西班牙","葡萄牙","英格兰","威尼斯","教皇国","奥斯曼","热那亚","托斯卡纳","瑞士","俄罗斯"],[],1623],["里昂",4.84,45.76,1631,"法兰西",9,2,["法兰西","西班牙","葡萄牙","英格兰","威尼斯","教皇国","奥斯曼","热那亚","托斯卡纳","瑞士","俄罗斯"],[],1430],["里昂",4.84,45.76,1686,"法兰西",9,2,["法兰西","西班牙","葡萄牙","英格兰","威尼斯","教皇国","奥斯曼","热那亚","托斯卡纳","瑞士","俄罗斯"],[],1430],["马赛",5.37,43.3,1628,"法兰西",9,2,["法兰西","西班牙","葡萄牙","英格兰","威尼斯","教皇国","奥斯曼","热那亚","托斯卡纳","瑞士","俄罗斯"],[],1425],["马赛",5.37,43.3,1677,"法兰西",9,2,["法兰西","西班牙","葡萄牙","英格兰","威尼斯","教皇国","奥斯曼","热那亚","托斯卡纳","瑞士","俄罗斯"],[],1425],["波尔多",-0.58,44.84,1644,"法兰西",9,2,["法兰西","西班牙","葡萄牙","英格兰","威尼斯","教皇国","奥斯曼","热那亚","托斯卡纳","瑞士","俄罗斯"],[],1412],["波尔多",-0.58,44.84,1690,"法兰西",9,2,["法兰西","西班牙","葡萄牙","英格兰","威尼斯","教皇国","奥斯曼","热那亚","托斯卡纳","瑞士","俄罗斯"],[],1412],["爱丁堡",-3.19,55.95,1582,"苏格兰",9,2,["法兰西","西班牙","葡萄牙","英格兰","威尼斯","教皇国","奥斯曼","苏格兰","热那亚","托斯卡纳","瑞士","俄罗斯"],[],1490],["爱丁堡",-3.19,55.95,1596,"苏格兰",9,2,["法兰西","西班牙","葡萄牙","英格兰","威尼斯","教皇国","奥斯曼","苏格兰","热那亚","托斯卡纳","瑞士","俄罗斯"],[],1490],["威尼斯",12.34,45.44,1621,"威尼斯",9,2,["法兰西","西班牙","葡萄牙","英格兰","威尼斯","教皇国","奥斯曼","热那亚","托斯卡纳","瑞士","俄罗斯"],[],1614],["威尼斯",12.34,45.44,1681,"威尼斯",9,2,["法兰西","西班牙","葡萄牙","英格兰","威尼斯","教皇国","奥斯曼","热那亚","托斯卡纳","瑞士","俄罗斯"],[],1614],["热那亚",8.93,44.41,1645,"热那亚",9,2,["法兰西","西班牙","葡萄牙","英格兰","威尼斯","教皇国","奥斯曼","热那亚","托斯卡纳","瑞士","俄罗斯"],[],1585],["热那亚",8.93,44.41,1698,"热那亚",9,2,["法兰西","西班牙","葡萄牙","英格兰","威尼斯","教皇国","奥斯曼","热那亚","托斯卡纳","瑞士","俄罗斯"],[],1585],["佛罗伦萨",11.25,43.77,1630,"托斯卡纳",9,2,["法兰西","西班牙","葡萄牙","英格兰","威尼斯","教皇国","奥斯曼","热那亚","托斯卡纳","瑞士","俄罗斯"],[],1607],["佛罗伦萨",11.25,43.77,1688,"托斯卡纳",9,2,["法兰西","西班牙","葡萄牙","英格兰","威尼斯","教皇国","奥斯曼","热那亚","托斯卡纳","瑞士","俄罗斯"],[],1607],["苏黎世",8.54,47.37,1649,"瑞士",9,2,["法兰西","西班牙","葡萄牙","威尼斯","教皇国","奥斯曼","热那亚","托斯卡纳","瑞士","俄罗斯"],[],1108],["苏黎世",8.54,47.37,1670,"瑞士",9,2,["法兰西","西班牙","葡萄牙","英格兰","威尼斯","教皇国","奥斯曼","热那亚","托斯卡纳","瑞士","俄罗斯"],[],1108],["阿姆斯特丹",4.9,52.37,1624,"荷兰",9,2,["法兰西","西班牙","葡萄牙","英格兰","威尼斯","教皇国","奥斯曼","热那亚","托斯卡纳","瑞士","俄罗斯"],[],1019],["阿姆斯特丹",4.9,52.37,1690,"荷兰",9,2,["法兰西","西班牙","葡萄牙","英格兰","威尼斯","教皇国","奥斯曼","热那亚","托斯卡纳","瑞士","俄罗斯"],[],1019],["斯德哥尔摩",18.07,59.33,1638,"瑞典",11,1,["瑞典","波兰立陶宛","丹麦","俄罗斯","神圣罗马帝国","英格兰"],[],1896],["斯德哥尔摩",18.07,59.33,1695,"瑞典",11,1,["瑞典","波兰立陶宛","丹麦","俄罗斯","神圣罗马帝国","英格兰"],[],1896],["华沙",21.01,52.23,1622,"波兰立陶宛",11,1,["瑞典","波兰立陶宛","丹麦","俄罗斯","神圣罗马帝国","英格兰"],[],1785],["华沙",21.01,52.23,1691,"波兰立陶宛",11,1,["瑞典","波兰立陶宛","丹麦","俄罗斯","神圣罗马帝国","英格兰"],[],1785],["哥本哈根",12.5,55.68,1620,"丹麦",11,1,["瑞典","波兰立陶宛","丹麦","俄罗斯","神圣罗马帝国","英格兰"],[],1926],["哥本哈根",12.5,55.68,1682,"丹麦",11,1,["瑞典","波兰立陶宛","丹麦","俄罗斯","神圣罗马帝国","英格兰"],[],1926],["克拉科夫",19.94,50.06,1624,"波兰立陶宛",11,1,["瑞典","波兰立陶宛","丹麦","俄罗斯","神圣罗马帝国","英格兰"],[],1786],["克拉科夫",19.94,50.06,1683,"波兰立陶宛",11,1,["瑞典","波兰立陶宛","丹麦","俄罗斯","神圣罗马帝国","英格兰"],[],1786],["斯摩棱斯克",32.05,54.78,1610,"俄罗斯",8,3,["瑞典","波兰立陶宛","丹麦","俄罗斯","神圣罗马帝国","英格兰"],[[1610,"俄罗斯"],[1633,"波兰立陶宛"],[1684,"俄罗斯"]],1754],["斯摩棱斯克",32.05,54.78,1633,"波兰立陶宛",8,3,["瑞典","波兰立陶宛","丹麦","俄罗斯","神圣罗马帝国","英格兰"],[[1610,"俄罗斯"],[1633,"波兰立陶宛"],[1684,"俄罗斯"]],1754],["斯摩棱斯克",32.05,54.78,1684,"俄罗斯",8,3,["瑞典","波兰立陶宛","丹麦","俄罗斯","神圣罗马帝国","英格兰"],[[1610,"俄罗斯"],[1633,"波兰立陶宛"],[1684,"俄罗斯"]],1754],["里加",24.1,56.95,1600,"波兰立陶宛",8,3,["瑞典","波兰立陶宛","丹麦","俄罗斯","神圣罗马帝国","英格兰"],[[1600,"波兰立陶宛"],[1662,"瑞典"]],1862],["里加",24.1,56.95,1662,"瑞典",8,3,["瑞典","波兰立陶宛","丹麦","俄罗斯","神圣罗马帝国","英格兰"],[[1600,"波兰立陶宛"],[1662,"瑞典"]],1862],["喀山",49.1,55.8,1638,"俄罗斯",11,2,[],[],1697],["喀山",49.1,55.8,1695,"俄罗斯",11,2,[],[],1697],["维也纳",16.37,48.21,1641,"神圣罗马帝国",11,2,[],[],754],["维也纳",16.37,48.21,1690,"神圣罗马帝国",11,2,[],[],754],["布拉格",14.42,50.09,1614,"神圣罗马帝国",11,2,[],[],778],["布拉格",14.42,50.09,1682,"神圣罗马帝国",11,2,[],[],778],["柏林",13.4,52.52,1642,"神圣罗马帝国",11,2,[],[],822],["柏林",13.4,52.52,1688,"神圣罗马帝国",11,2,[],[],822],["慕尼黑",11.58,48.14,1636,"神圣罗马帝国",11,2,[],[],896],["慕尼黑",11.58,48.14,1684,"神圣罗马帝国",11,2,[],[],896],["纽伦堡",11.08,49.45,1628,"神圣罗马帝国",11,2,[],[],995],["纽伦堡",11.08,49.45,1671,"神圣罗马帝国",11,2,[],[],995],["雅典",23.72,38,1630,"奥斯曼",9,2,["奥斯曼","埃塞俄比亚","摩洛哥","西班牙","威尼斯","葡萄牙","波斯"],[],2129],["雅典",23.72,38,1695,"奥斯曼",9,2,["奥斯曼","埃塞俄比亚","摩洛哥","西班牙","威尼斯","葡萄牙","波斯"],[],2129],["阿勒颇",37.16,36.2,1635,"奥斯曼",9,2,[],[],2331],["阿勒颇",37.16,36.2,1690,"奥斯曼",9,2,[],[],2331],["耶路撒冷",35.22,31.77,1626,"奥斯曼",9,2,[],[],2343],["耶路撒冷",35.22,31.77,1670,"奥斯曼",9,2,[],[],2343],["大马士革",36.3,33.51,1595,"奥斯曼",9,2,["奥斯曼","埃塞俄比亚","摩洛哥","西班牙","威尼斯","葡萄牙","波斯"],[],2339],["大马士革",36.3,33.51,1698,"奥斯曼",9,2,["奥斯曼","埃塞俄比亚","摩洛哥","西班牙","威尼斯","葡萄牙","波斯"],[],2339],["马拉喀什",-7.99,31.63,1620,"摩洛哥",9,2,["奥斯曼","埃塞俄比亚","摩洛哥","西班牙","威尼斯","葡萄牙","波斯"],[],2629],["马拉喀什",-7.99,31.63,1683,"摩洛哥",9,2,["奥斯曼","埃塞俄比亚","摩洛哥","西班牙","威尼斯","葡萄牙","波斯"],[],2629],["亚历山大",29.95,31.13,1636,"奥斯曼",9,2,[],[],2540],["亚历山大",29.95,31.13,1690,"奥斯曼",9,2,[],[],2540],["贡德尔",37.47,12.6,1661,"埃塞俄比亚",9,2,["奥斯曼","埃塞俄比亚","摩洛哥","西班牙","威尼斯","葡萄牙","波斯"],[],3619],["贡德尔",37.47,12.6,1695,"埃塞俄比亚",9,2,["奥斯曼","埃塞俄比亚","摩洛哥","西班牙","威尼斯","葡萄牙","波斯"],[],3619],["尼科西亚",33.36,35.17,1612,"奥斯曼",9,2,["奥斯曼","埃塞俄比亚","摩洛哥","西班牙","威尼斯","葡萄牙","波斯"],[],2314],["尼科西亚",33.36,35.17,1685,"奥斯曼",9,2,["奥斯曼","埃塞俄比亚","摩洛哥","西班牙","威尼斯","葡萄牙","波斯"],[],2314],["哈瓦那",-82.36,23.05,1624,"西班牙",11,2,["葡萄牙","荷兰","英格兰","法兰西","西班牙"],[],3316],["哈瓦那",-82.36,23.05,1687,"西班牙",11,2,["葡萄牙","荷兰","英格兰","法兰西","西班牙"],[],3316],["墨西哥城",-99.13,19.43,1590,"西班牙",11,2,["葡萄牙","荷兰","英格兰","法兰西","西班牙"],[],3264],["墨西哥城",-99.13,19.43,1670,"西班牙",11,2,["葡萄牙","荷兰","英格兰","法兰西","西班牙"],[],3264],["利马",-77,-12.05,1590,"西班牙",11,2,["葡萄牙","荷兰","英格兰","法兰西","西班牙"],[],3373],["利马",-77,-12.05,1662,"西班牙",11,2,["葡萄牙","荷兰","英格兰","法兰西","西班牙"],[],3373],["巴拿马",-79.5,9.03,1628,"西班牙",11,2,["葡萄牙","荷兰","英格兰","法兰西","西班牙"],[],3360],["巴拿马",-79.5,9.03,1669,"西班牙",11,2,["葡萄牙","荷兰","英格兰","法兰西","西班牙"],[],3360],["波哥大",-74.07,4.6,1631,"西班牙",11,2,["葡萄牙","荷兰","英格兰","法兰西","西班牙"],[],3350],["波哥大",-74.07,4.6,1691,"西班牙",11,2,["葡萄牙","荷兰","英格兰","法兰西","西班牙"],[],3350],["里约热内卢",-43.2,-22.86,1668,"葡萄牙",11,2,["葡萄牙","荷兰","英格兰","法兰西","西班牙"],[],3476],["里约热内卢",-43.2,-22.86,1692,"葡萄牙",11,2,["葡萄牙","荷兰","英格兰","法兰西","西班牙"],[],3476],["圣保罗",-46.63,-23.55,1656,"葡萄牙",11,2,["葡萄牙","荷兰","法兰西","西班牙"],[],3478],["圣保罗",-46.63,-23.55,1692,"葡萄牙",11,2,["葡萄牙","荷兰","英格兰","法兰西","西班牙"],[],3478],["布宜诺斯艾利斯",-58.45,-34.65,1621,"西班牙",11,2,["葡萄牙","荷兰","英格兰","法兰西","西班牙"],[],3427],["布宜诺斯艾利斯",-58.45,-34.65,1677,"西班牙",11,2,["葡萄牙","荷兰","英格兰","法兰西","西班牙"],[],3427],["新阿姆斯特丹",-73.95,40.78,1640,"荷兰",8,3,["葡萄牙","荷兰","英格兰","法兰西","西班牙"],[],3219],["新阿姆斯特丹",-73.95,40.78,1658,"荷兰",8,3,["葡萄牙","荷兰","法兰西","西班牙"],[],3219],["波士顿",-71.1,42.36,1636,"英格兰",8,3,["葡萄牙","荷兰","英格兰","法兰西","西班牙"],[],3206],["波士顿",-71.1,42.36,1688,"英格兰",8,3,["葡萄牙","荷兰","英格兰","法兰西","西班牙"],[],3206],["魁北克",-71.25,46.85,1643,"法兰西",8,3,["葡萄牙","荷兰","英格兰","法兰西","西班牙"],[],3157],["魁北克",-71.25,46.85,1681,"法兰西",8,3,["葡萄牙","荷兰","英格兰","法兰西","西班牙"],[],3157],["蒙特利尔",-73.62,45.52,1668,"法兰西",8,3,["葡萄牙","荷兰","英格兰","法兰西","西班牙"],[],3160],["蒙特利尔",-73.62,45.52,1695,"法兰西",8,3,["葡萄牙","荷兰","英格兰","法兰西","西班牙"],[],3160],["詹姆斯敦",-76.85,37.2,1618,"英格兰",8,3,["葡萄牙","荷兰","英格兰","法兰西","西班牙"],[],3229],["詹姆斯敦",-76.85,37.2,1688,"英格兰",8,3,["葡萄牙","荷兰","英格兰","法兰西","西班牙"],[],3229],["累西腓",-34.95,-8.1,1645,"荷兰",8,3,["葡萄牙","荷兰","英格兰","法兰西","西班牙"],[[1645,"荷兰"],[1660,"葡萄牙"]],3465,[1654,"葡萄牙",["英格兰","法兰西","西班牙"]]],["累西腓",-34.95,-8.1,1660,"葡萄牙",8,3,["葡萄牙","荷兰","英格兰","法兰西","西班牙"],[[1645,"荷兰"],[1660,"葡萄牙"]],3465],["开普敦",18.5,-33.92,1668,"荷兰",8,3,["葡萄牙","荷兰","英格兰","法兰西","西班牙"],[],3582],["开普敦",18.5,-33.92,1696,"荷兰",8,3,["葡萄牙","荷兰","英格兰","法兰西","西班牙"],[],3582],["罗安达",13.3,-8.88,1645,"荷兰",8,3,[],[],3568],["罗安达",13.3,-8.88,1665,"葡萄牙",8,3,[],[],3568],["果阿",73.95,15.45,1658,"葡萄牙",8,3,[],[],2813],["果阿",73.95,15.45,1696,"葡萄牙",8,3,[],[],2813],["库斯科",-71.98,-13.52,1688,"西班牙",8,3,[],[],3382]],T,[["山东",1585,1,"ming",0,[119.044809,36.155603,3.68113,-2.921532,-2.070423,2.893433,2.062456],["nearby","北直隶"],""],["河南",1585,1,"ming",0,[113.610762,34.543982,3.388232,-2.665488,-2.458506,2.689073,2.458045],["nearby","北直隶"],""],["浙江",1585,1,"ming",0,[119.938462,28.994369,2.741094,-2.175471,-1.82021,2.141948,1.819157],["nearby","南直隶"],""],["福建",1585,1,"ming",0,[117.57979,25.840796,3.241664,-2.57275,-2.444475,2.528072,2.440347],["nearby","江西"],""],["四川",1585,1,"ming",0,[105.639368,30.215063,5.347741,-4.223813,-4.244239,4.09492,4.179859],["nearby","贵州"],""],["广东",1585,2,"ming",0,[112.223823,22.004831,5.753454,-4.566233,-3.841633,4.506345,3.810942],["nearby","广西"],""],["江西",1585,2,"ming",0,[115.8222,27.93013,3.464673,-2.075326,-2.74974,2.065358,2.74626],["nearby","湖广"],""],["湖广",1585,2,"ming",0,[111.975028,29.331697,5.687195,-3.79821,-4.513647,3.621885,4.511452],["nearby","江西"],""],["南直隶",1585,2,"ming",0,[118.1569,32.531418,4.12644,-3.232496,-3.256889,3.274952,3.250081],["nearby","浙江"],""],["北直隶",1585,2,"ming",0,[116.453188,38.099359,3.995792,-2.658302,-3.171264,2.599838,3.165401],["nearby","山东"],""],["山西",1585,2,"ming",0,[112.389859,38.081899,3.200427,-1.610173,-2.540022,1.539913,2.528199],["nearby","陕西"],""],["广西",1585,3,"ming",0,[108.615999,24.04496,3.894785,-3.091099,-2.267306,3.071845,2.24519],["nearby","广东"],""],["陕西",1585,3,"ming",0,[104.58532,35.600511,6.890992,-5.37087,-4.40489,5.469041,4.088267],["nearby","四川"],""],["云南",1585,3,"ming",0,[101.658169,25.617058,4.652223,-3.69224,-3.160905,3.68668,3.146982],["nearby","四川"],""],["贵州",1585,3,"ming",0,[106.649803,27.139107,3.387162,-2.688223,-2.51733,2.593072,2.483968],["nearby","四川"],""],["京畿道",1585,1,"korea",0,[126.915178,37.974568,1.244488,-0.715304,-0.987689,0.722672,0.985576],["nearby","江原道"],""],["平安道",1585,1,"korea",0,[126.618021,40.200763,2.245153,-1.781868,-1.688278,1.738845,1.676303],["nearby","咸镜道"],""],["咸镜道",1585,1,"korea",0,[128.730513,40.757607,2.844319,-1.510195,-2.257396,1.457126,2.247244],["nearby","平安道"],""],["庆尚道",1585,1,"korea",0,[128.608691,35.960462,1.593234,-0.787331,-1.264471,0.79126,1.263002],["nearby","忠清道"],""],["全罗道",1585,1,"korea",0,[126.875024,34.677381,1.863889,-0.806965,-1.479277,0.804883,1.477696],["nearby","忠清道"],""],["黄海道",1585,2,"korea",0,[125.440989,38.1915,0.821699,-0.652142,-0.515495,0.6469,0.515456],["nearby","京畿道"],""],["忠清道",1585,3,"korea",0,[127.055104,36.486984,0.977254,-0.742707,-0.775599,0.740432,0.7731],["nearby","庆尚道"],""],["江原道",1585,3,"korea",0,[128.382622,37.780944,1.093487,-0.833751,-0.867847,0.838947,0.865007],["nearby","京畿道"],""],["萨摩藩",1644,1,"han",0,[129.897848,29.793896,3.078324,-1.217865,-2.443114,1.162319,2.435263],["house","岛津家"],""],["长州藩",1644,1,"han",0,[131.719268,34.2205,0.78371,-0.618342,-0.444539,0.621992,0.444073],["house","毛利家"],""],["仙台藩",1644,1,"han",0,[141.125647,38.570385,0.846366,-0.64746,-0.671719,0.637776,0.668586],["house","伊达家"],""],["加贺藩",1644,1,"han",0,[137.10274,36.827486,0.8866,-0.533438,-0.703651,0.532409,0.70265],["house","前田家"],""],["土佐藩",1644,1,"han",0,[133.372021,33.273466,0.951747,-0.755354,-0.562035,0.750429,0.560906],["house","山内家"],""],["尾张藩",1644,1,"han",0,[137.212925,35.388037,0.873434,-0.511935,-0.693202,0.508474,0.691777],["house","德川家"],""],["福冈藩",1644,1,"han",0,[130.527587,33.677728,0.449101,-0.35643,-0.265609,0.356124,0.265393],["house","黑田家"],""],["佐贺藩",1644,1,"han",0,[130.143739,33.132399,0.49563,-0.280311,-0.393357,0.279811,0.392835],["house","锅岛家"],""],["熊本藩",1644,2,"han",0,[130.837321,32.66773,0.610944,-0.362334,-0.484877,0.359982,0.48428],["house","细川家"],""],["纪州藩",1644,2,"han",0,[135.894287,34.061199,0.875606,-0.694925,-0.629768,0.691516,0.628113],["house","德川家"],""],["广岛藩",1644,2,"han",0,[132.767109,34.593587,0.659077,-0.496099,-0.523077,0.493312,0.522395],["house","浅野家"],""],["盛冈藩",1644,2,"han",0,[141.331181,40.349175,1.510077,-0.564966,-1.198474,0.569665,1.196806],["house","南部家"],""],["久保田藩",1644,2,"han",0,[140.355888,39.741478,1.024812,-0.501949,-0.813343,0.497584,0.811828],["house","佐竹家"],""],["米泽藩",1644,2,"han",0,[140.248212,37.924253,0.62165,-0.492107,-0.267678,0.493373,0.266782],["house","上杉家"],""],["弘前藩",1644,2,"han",0,[140.443113,40.829874,0.560797,-0.445077,-0.436166,0.444258,0.436047],["house","津轻家"],""],["饫肥藩",1644,2,"han",0,[131.25058,31.489042,0.332933,-0.190256,-0.264233,0.189188,0.263899],["house","伊东家"],""],["德岛藩",1644,2,"han",0,[134.44619,34.080707,0.734415,-0.582869,-0.575914,0.57824,0.57418],["house","蜂须贺家"],""],["鸟取藩",1644,2,"han",0,[133.875004,35.37436,0.661242,-0.524777,-0.236575,0.524795,0.233947],["house","池田家"],""],["水户藩",1644,3,"han",0,[140.429525,36.599225,0.493832,-0.2913,-0.39193,0.291008,0.391705],["house","德川家"],""],["对马藩",1644,3,"han",0,[129.329,34.395,0.385653,-0.131588,-0.306074,0.130822,0.30595],["house","宗家"],""],["松代藩",1644,3,"han",0,[138.16512,36.580081,0.226759,-0.172231,-0.179967,0.171876,0.179898],["house","真田家"],""],["彦根藩",1644,3,"han",0,[136.144817,35.312887,0.365627,-0.183329,-0.29018,0.183427,0.290081],["house","井伊家"],""],["冈山藩",1644,3,"han",0,[134.012929,34.716959,0.351774,-0.24407,-0.279186,0.243361,0.278815],["house","池田家"],""],["人吉藩",1644,3,"han",0,[130.843027,32.274271,0.272742,-0.216462,-0.212796,0.215942,0.212582],["house","相良家"],""],["教皇国",1644,1,"italy",0,[9.834988,43.034873,4.814334,-3.650169,-2.017279,3.8209,1.882863],["nearby","托斯卡纳"],""],["热那亚",1644,1,"italy",0,[8.681221,42.972679,2.024366,-0.90094,-1.606639,0.899254,1.605235],["nearby","米兰"],"热那亚共和国"],["托斯卡纳",1644,1,"italy",0,[10.92447,43.430995,1.40114,-0.905315,-1.112016,0.91851,1.10322],["nearby","教皇国"],"托斯卡纳大公国"],["米兰",1644,1,"italy",0,[9.253258,45.254872,1.42225,-0.932121,-1.12877,0.945285,1.124336],["nearby","帕尔马"],"米兰公国"],["摩德纳",1644,1,"italy",0,[10.788771,44.570374,0.626609,-0.361552,-0.497309,0.359424,0.49723],["nearby","教皇国"],"摩德纳公国"],["曼托瓦",1644,2,"italy",0,[9.676759,44.913109,1.525868,-1.211006,-0.494073,1.210611,0.481154],["nearby","米兰"],"曼托瓦公国"],["卢卡",1644,2,"italy",0,[10.467556,43.950281,0.252578,-0.177865,-0.200459,0.177725,0.200417],["nearby","托斯卡纳"],"卢卡共和国"],["帕尔马",1644,2,"italy",0,[10.549189,43.67342,1.857297,-0.991028,-1.474046,1.02549,1.460163],["nearby","米兰"],"帕尔马公国"],["皮翁比诺",1644,3,"italy",0,[10.490456,42.91581,0.360142,-0.285827,-0.20682,0.285062,0.206786],["nearby","托斯卡纳"],"皮翁比诺公国"],["圣马力诺",1644,3,"italy",0,[12.460189,43.927243,0.07875,-0.050197,-0.0625,0.050238,0.062493],["nearby","教皇国"],"圣马力诺共和国"],["波希米亚",1644,1,"empire",0,[14.426655,49.801388,1.950915,-1.547057,-1.279269,1.548345,1.27903],["nearby","萨克森"],"波希米亚王国"],["巴伐利亚",1644,1,"empire",0,[12.259336,48.719377,1.707489,-1.120293,-1.35515,1.119673,1.34808],["nearby","蒂罗尔"],""],["萨克森",1644,1,"empire",0,[12.9307,51.175638,1.973123,-1.56597,-1.029566,1.564164,1.017979],["nearby","波希米亚"],"萨克森选侯国"],["勃兰登堡",1644,1,"empire",0,[13.497374,52.778747,2.051528,-1.628197,-1.160857,1.608811,1.139968],["nearby","萨克森"],"勃兰登堡选侯国"],["奥地利",1644,1,"empire",0,[15.230363,48.222845,1.704337,-1.350708,-0.81797,1.352648,0.814514],["nearby","摩拉维亚"],"奥地利大公国"],["蒂罗尔",1644,2,"empire",0,[11.446177,46.770794,1.454053,-0.896695,-1.15401,0.902603,1.151581],["nearby","巴伐利亚"],"蒂罗尔伯国"],["摩拉维亚",1644,2,"empire",0,[16.738365,49.426454,1.327453,-1.053534,-0.767208,1.045978,0.766916],["nearby","波希米亚"],"摩拉维亚侯国"],["梅克伦堡",1644,2,"empire",0,[12.239701,53.711269,1.155358,-0.915723,-0.641669,0.916951,0.638177],["nearby","勃兰登堡"],"梅克伦堡公国"],["符腾堡",1644,2,"empire",0,[8.544194,48.238486,1.547037,-1.227807,-0.914488,1.205822,0.898601],["latN","48.5"],"符腾堡公国"],["波美拉尼亚",1644,3,"empire",0,[14.90058,53.841011,1.853066,-1.460938,-0.892795,1.470687,0.871206],["nearby","勃兰登堡"],"波美拉尼亚公国"],["美因茨",1644,3,"empire",0,[9.532924,50.500929,1.381146,-1.096147,-1.065759,1.074185,1.06318],["nearby","萨克森"],"美因茨选侯国"],["班贝格",1644,3,"empire",0,[11.017592,50.094846,0.556848,-0.314241,-0.441943,0.315717,0.44169],["nearby","巴伐利亚"],"班贝格主教区"],["亚齐",1644,1,"ports",0,[98.615905,1.810797,5.164587,-3.582503,-4.098879,3.589818,4.09427],["nearby","柔佛"],""],["柔佛",1644,1,"ports",0,[102.108997,1.8947,4.684935,-2.857972,-3.718203,2.860153,3.71798],["nearby","亚齐"],""],["马打兰",1644,1,"ports",0,[111.284302,-7.3665,5.357744,-4.252177,-1.393529,4.251637,1.423183],["nearby","万丹"],""],["万丹",1644,1,"ports",0,[104.929466,-5.610466,3.527978,-2.799982,-1.992562,2.788312,2.005297],["nearby","巨港"],""],["戈瓦",1644,1,"ports",0,[118.932191,-3.8765,6.583992,-3.063436,-5.220933,3.099225,5.22539],["nearby","卢武"],""],["巨港",1644,2,"ports",0,[105.4544,-3.029777,3.561706,-2.823144,-1.540509,2.826751,1.54319],["nearby","占碑"],""],["苏禄",1644,2,"ports",0,[120.621,5.715,1.013979,-0.804746,-0.665986,0.803591,0.665443],["latN","6.0"],""],["占碑",1644,2,"ports",0,[103.32965,-1.956681,2.662107,-2.001805,-2.11261,2.001543,2.112783],["nearby","柔佛"],""],["三发",1644,2,"ports",0,[109.371823,1.24686,0.789041,-0.516762,-0.626223,0.516758,0.626185],["latN","1.2"],""],["卢武",1644,3,"ports",0,[120.611159,-2.719678,1.454003,-1.15397,-0.916296,1.153891,0.916515],["nearby","戈瓦"],""],["布顿",1644,3,"ports",0,[122.53,-4.833,1.082362,-0.719936,-0.858786,0.72114,0.859017],["latS","5.0"],""],["比马",1644,3,"ports",0,[118.854275,-8.898132,0.913586,-0.725068,-0.673786,0.72454,0.674804],["nearby","戈瓦"],""],["克里米亚",1644,1,"danube",0,[36.645075,46.055815,4.073847,-3.157718,-1.708021,3.233212,1.641674],["latN","46.0"],"克里米亚汗国"],["特兰西瓦尼亚",1644,1,"danube",0,[23.666567,46.812195,2.458053,-1.879384,-1.830715,1.950835,1.823355],["nearby","瓦拉几亚"],"特兰西瓦尼亚公国"],["瓦拉几亚",1644,1,"danube",0,[25.116224,44.716409,2.539484,-2.011731,-1.071908,2.015463,1.063811],["nearby","特兰西瓦尼亚"],"瓦拉几亚公国"],["摩尔达维亚",1644,1,"danube",0,[27.147163,46.99764,2.11412,-1.499138,-1.677873,1.522319,1.667479],["nearby","特兰西瓦尼亚"],"摩尔达维亚公国"],["拉古萨",1644,1,"danube",0,[17.681697,42.888002,0.816903,-0.645086,-0.476419,0.648336,0.472839],["latN","42.9"],"拉古萨共和国"],["西格鲁吉亚",1644,3,"danube",0,[41.211097,43.024003,2.315616,-1.789632,-1.316501,1.83779,1.286761],["latN","43.0"],"西格鲁吉亚诸公国"],["荷兰省",1644,1,"lowlands",0,[4.791738,52.436059,1.106255,-0.574729,-0.87798,0.565133,0.877196],["nearby","乌得勒支省"],""],["弗里斯兰省",1644,1,"lowlands",0,[5.730516,53.086264,0.515779,-0.406675,-0.387873,0.409348,0.387623],["nearby","上艾瑟尔省"],""],["海尔德兰省",1644,1,"lowlands",0,[5.868855,52.134768,0.720537,-0.569822,-0.440206,0.571855,0.440193],["nearby","乌得勒支省"],""],["泽兰省",1644,1,"lowlands",0,[3.799343,51.604361,0.276819,-0.219116,-0.210295,0.219697,0.210048],["nearby","荷兰省"],""],["乌得勒支省",1644,1,"lowlands",0,[5.277756,52.06984,0.390162,-0.30803,-0.239163,0.309652,0.238755],["nearby","海尔德兰省"],""],["格罗宁根省",1644,2,"lowlands",0,[6.719079,53.140519,0.492527,-0.388639,-0.374169,0.390895,0.372248],["nearby","弗里斯兰省"],""],["上艾瑟尔省",1644,3,"lowlands",0,[6.314576,52.498718,0.575041,-0.451656,-0.371222,0.456382,0.370286],["nearby","海尔德兰省"],""],["迈索尔",1644,1,"deccan",0,[76.864202,12.397114,1.529856,-1.213384,-0.771335,1.214172,0.771193],["nearby","马杜赖"],""],["马杜赖",1644,1,"deccan",0,[77.880025,10.430101,2.806088,-1.296876,-2.227054,1.303226,2.226942],["nearby","特拉凡哥尔"],""],["科钦",1644,1,"deccan",0,[76.530516,10.331624,0.659327,-0.522531,-0.442415,0.523275,0.44234],["nearby","马杜赖"],"科钦王国"],["特拉凡哥尔",1644,1,"deccan",0,[77.033342,9.084892,1.271138,-0.740381,-1.00884,0.743593,1.008528],["nearby","马杜赖"],""],["坦焦尔",1644,1,"deccan",0,[79.352466,10.644226,0.845728,-0.501724,-0.671212,0.503157,0.670811],["nearby","马杜赖"],""],["卡利卡特",1644,2,"deccan",0,[76.151393,11.225625,0.777865,-0.588975,-0.617353,0.590257,0.617298],["nearby","马杜赖"],""],["金吉",1644,2,"deccan",0,[79.365607,11.945777,1.020286,-0.79401,-0.80975,0.793337,0.809717],["nearby","马杜赖"],""],["伊克里",1644,3,"deccan",0,[75.212895,13.471112,1.432711,-0.832761,-1.137072,0.837639,1.136981],["nearby","迈索尔"],""],["库格",1644,3,"deccan",0,[75.596831,12.36456,0.371966,-0.295211,-0.241972,0.29515,0.241968],["nearby","伊克里"],""],["大清",1644,0,"east",0,[119.434172,41.786318,13.137757,-10.389231,-7.367884,10.426792,6.771962],null,""],["大清",1647,0,"east",0,[115.724234,33.683827,19.611577,-13.779087,-15.564744,13.036229,14.661838],null,""],["大清",1660,0,"east",0,[119.14967,34.416865,24.202475,-19.208313,-17.364703,13.632672,15.601091],null,""],["大清",1676,0,"east",0,[119.162151,34.416865,21.877527,-16.283683,-17.363117,13.624947,15.599974],null,""],["大清",1695,0,"east",0,[118.377732,37.049179,23.874244,-18.550891,-18.947812,14.109218,18.152777],null,""],["大清",1720,0,"east",0,[115.598109,37.049179,24.298278,-18.249937,-19.284348,15.803354,18.35844],null,""],["明朝",1585,0,"east",0,[111.337093,30.470426,16.035318,-12.414412,-12.726443,10.331812,12.193873],null,"大明"],["明朝",1643,0,"east",0,[110.14867,29.719145,14.85404,-11.357559,-11.788921,10.547198,11.470655],null,"大明"],["明朝",1644,0,"east",0,[110.01567,27.214464,14.161104,-11.238971,-9.235492,10.659824,9.007152],null,"南明"],["明朝",1646,0,"east",0,[110.01567,26.292509,14.161104,-11.238971,-8.244564,10.659824,8.09556],null,"南明"],["明朝",1647,0,"east",0,[110.01567,26.292509,14.161104,-11.238971,-8.244564,10.659824,8.09556],null,"南明"],["明朝",1652,0,"east",0,[108.63817,28.104746,12.661634,-10.007294,-6.39898,10.048916,6.291682],null,"南明"],["俄罗斯",1575,0,"north",0,[45.801426,62.195386,22.62773,-10.621263,-17.958516,8.034778,17.698667],null,""],["俄罗斯",1595,0,"north",0,[53.439198,61.524593,23.830753,-13.936774,-18.913296,12.34526,18.111353],null,""],["俄罗斯",1610,0,"north",0,[59.562816,61.524593,24.285388,-17.38119,-19.274117,15.077218,17.41786],null,""],["俄罗斯",1625,0,"north",0,[64.633561,61.887965,24.34662,-18.865025,-19.322714,16.105515,16.869764],null,""],["俄罗斯",1635,0,"north",0,[80.045984,61.887965,33.053049,-26.232578,-20.842344,22.662871,12.520466],null,""],["俄罗斯",1642,0,"north",0,[90.504867,61.887965,38.437911,-30.506279,-22.11727,23.443444,9.230834],null,""],["莫卧儿",1572,0,"south",0,[75.03086,26.329712,11.830115,-8.880556,-8.886861,9.38898,8.717243],null,""],["莫卧儿",1579,0,"south",0,[77.550639,26.329712,14.419868,-11.046828,-8.93576,11.44434,8.815927],null,""],["莫卧儿",1585,0,"south",0,[77.396222,27.178659,14.592306,-10.914646,-9.748353,11.581195,9.646968],null,""],["莫卧儿",1595,0,"south",0,[75.750383,27.178659,16.423373,-12.86689,-9.722643,13.034423,9.584108],null,""],["莫卧儿",1650,0,"south",0,[76.88182,27.32396,17.667338,-13.856375,-9.860574,14.021697,9.772275],null,""],["莫卧儿",1695,0,"south",0,[77.339693,25.016918,18.513421,-14.255634,-12.12768,14.693192,12.090743],null,""],["波兰立陶宛",1575,0,"europePart",0,[25.46322,52.899737,8.599082,-6.268466,-5.862044,6.824669,5.783594],null,""],["波兰立陶宛",1630,0,"europePart",0,[25.46322,52.395554,8.599082,-6.268466,-5.384852,6.824669,5.282318],null,""],["波兰立陶宛",1648,0,"europePart",0,[25.438208,52.810541,8.583306,-6.253528,-4.971184,6.812148,4.940022],null,""],["波兰立陶宛",1659,0,"europePart",0,[24.750128,52.810541,7.3611,-5.842143,-4.958457,5.656844,4.941191],null,""],["波兰立陶宛",1675,0,"europePart",0,[23.9577,52.810541,6.762836,-5.367331,-4.94815,5.284879,4.937065],null,""],["波兰立陶宛",1700,0,"europePart",0,[24.834712,52.395554,8.094442,-5.89276,-5.373038,6.42416,5.257273],null,""],["波斯",1579,0,"mid",0,[55.628537,33.404685,13.169739,-9.15846,-8.586739,10.452174,8.167402],null,""],["波斯",1590,0,"mid",0,[57.343188,33.279707,11.340332,-8.66627,-8.222059,9.000264,8.117171],null,""],["波斯",1598,0,"mid",0,[55.539789,33.279707,10.324589,-7.645605,-8.194118,7.704597,8.039736],null,""],["波斯",1605,0,"mid",0,[54.077326,33.841603,11.36544,-8.007849,-9.020191,8.970491,8.508597],null,""],["波斯",1625,0,"mid",0,[54.067745,34.169009,14.824777,-11.29657,-9.123021,11.765696,8.829399],null,""],["波斯",1720,0,"mid",0,[53.876425,34.169009,11.521377,-7.858383,-9.117773,9.14395,8.81682],null,""]],["qe6BmhBiBe0BeoE6B4BQyBIWD8DhBwBEE2CT-BIkBGgCImBFmCnB-BNcrBmBfqBPoBRWRmBTsCnBwBjCqFjCiDPKBcGSWgBsByB4CiCQgBQDMEgC-BSDqBS8CKuBiB8BWJeKFiB9BsBnBeNsBEmD0ByBQwBI6BUiDSeDAUEOYcS2BQY4BwBmBS6BMiBWMO4BDyCXQAsBPe5BWtCanBMnBL7BEtEqDCuB9CYlBgBfoBvCU3BUnBcrFLpBjBhBHVBZkBDwD5BODmBAyCK6BOyBDUOkBmCDdUVTVEFQJSUSCKVK5BINYZWBSXKDCIJSCMcjBKHWHMPLPBIVSFAARRKNFDvBHJdLFJAZKbBHJFGLGAEMQAqBJBQmBQILNHATGTMHIiBKCMUZ-BBQHMSEQKmBNcTiBBKPWCOHGEmBTEHJVL1BHNEJJNCFIDYKIFPbDJQdMFINeDOGBOKIEYIGSXBRGJYDHZMXCLTKDNNFRXHDLGZmBPADJIbFDCJKAsBXYQWEBS0BGEDAXGBMMKAqBpB0CfoBEKDNDAJGJKFYBKVJRCJOAIMICSTiBFFMLGNOXIDKEKMEUJMCGDGMMIEFHbCRGLaHAERKAEqBNKHGRQLmCVSNTfGF4BEMECCHIBuBaNIXaECpBKFIGHqBaSeMlBCFICYqCQUDMVMCSJDLNLCJcBWLICHOAIGEMTDLG5BNGdFNCCKHGHADJELaTBHJJIrBGCAcEAGTOLSBSKAJHJGHeHADNFFTTXFfaQPfYTWJMGGJBNnBDLKJCtBFFHLG3CCHDJRJFLCTcXZHRELIJALRTNKPJEMXOZmBMaFGTADJILLDvDGzBLRGHMYFMEMMtBMLDRRfHRhBjBfBJKJSBTPVJMSPOTIpCEJDLTAJIHJJIXFHlBJREPXPDTNFLGJHJZFVKdJXBhBWrBOTQzBKZYXMdIzBCKGmBGKWNY5B8BlCyBhBMlBalBSFKWqBGY3BwBLU7BKrCAZETIzCLrCbpErDRbRJvB1BXR_BhDPRHVRPbpBTP9BvCRJJThBnBPZVLPfTNlB3BnCkCnDqB3B6B5BoBvBgChBSLENDLOhB8BnBWfIPLlChBnBxBdZXShB6CLIhCRNALGf0BLM3BSVOL0BHKvBkBVYJ8BJKtCIbQdgBNcRkCJO1BsBJQPiCJOlCuBZa","8Pk1B4HOkBiBYauBkCmCUcIkBxB-D1BwBfsBJuBd8BL2CJmBVBPNzBLjBR_Cd9B9BPHRBDMNGnBmBhBYrBQ_BEROxB8BnB0CnBaZEhCLzDdnDEnC7BhBENcbMfiBxBN9BETJXM3CGVHvC7BEgBLgBbmBAYHaFEuB2EW4BIQsBwBSuCoBuBW4BASZ-BB2BxBERIJMPI9CSPDbRnBSRRIgBOMgBSOSMkBOScOKQGgBOKiBBQGUcUGoBJaI0BuBIsBXsBCSI4BGuCcsEWAwBrBkClBKA4BawDsCoEiCqBS0BGEYQGIKWoBU6BUiDsB0C2CwHuBkCqBqBsBeMYoBV4BNiDK-DADQGMmCmCiDkCiBsBc0CJ4BKcAWoBQ2DW0EEoBDoClBoBH8BCwDYH3CX5BFzBO7C0BlDsD_D0Bf8CrC2ErCoEnFzBlBdNFJFXApCwCG-Ca-BIiBJwCxBiE5BgBV8BZuGfkF7BoBHaNYBQhCDVjB_BnB1EL7ES5BhCR1BhBjDHtBPTInChCNBRERhBhDhC1BzBXfHTvBCzBMXAIfFtBjBhDNPPNjDjBhBmBHQJkChBezBUhBAlBRlBD9BanBEbBjBJxBnBXhBPvBBVOvBARHTrCjCVnBDPCRgB3BERPlCGrBGPcXcNoBXmBpBMRGlBHjCK3CmB5CajBIXArBNX1BT_CV_BVbFrCJnDCrBHnEtCZbrBlC5B5BdPxBN1BErBSVUTgBPKGsC","2kBgxBmN9CqClCexByB_BqDiCuB-C6CwBqCOiCTqBlBoBtBiBlCkDvBaPOlBmCMgBrBCdSvEkChBMlBCvCVhCbpBNjFpDdJ7BBxFcbAnCVtCxBjCRlBCO6CC2BkBwDN2BEoEb0CPWlBgBNmBsC4ByCmBQMgBcIwBUSoBWkCLuBAiC0BqD8BMQGSFuB3BoGT6BZwBP6BSLSByCkBSFMPiC1D2Bb-B5B0BOWFsBbOAOG6BiBUOMUY8CMWiCsCGWN-CGW8BkCaqBIBuCIuCFuEKKecIiBac6BWoCuC9CQNSA8BgCUM2CcYIUOwC8DoBe4CoBSAgCXSASKIBFRQSYNDOHGGGEDGEROFKCOKIkBHYMawBSKHVCVgBCGiBqBRJNQTHVWVEfBHhBJADSFKNGhBoCUMRJPIZQFKNCNDLLHXDLHRxBgBjBYNIhBFFKRFVdfBP6BuBOD8BxCKbQNUHMXBfNbJFlCRjBfZJlCDHRApBPTODGUEmBOMuBD4BIoBgBgBMyBJiBOkBDWjBGXAfGPkBpBaRUdMhBEbFP1BENDLTiBDEQwBLKjBUPFPGFMCaUoBFPQVBLScYKiBRceMWqBQGSYSASXATPGIhBIJaJIJCLPFDFCNIFYGCNaRWBiBKiBUBmBGCcZcxBFHLADPCNNPHVRTAJSVRJ7BAILyBDHRdpBJxBLdtBdhBFZONL1CUKJYNBTJNrBTVjBjBNPdIESWgBKKIKgBsBKYaaM6DI0CXMJDRCFUTQHAFVAAFaRVTNEDNGRHDFJHBPGlBNHJFCJVJIETQFWCIQOEKFCXOSgCaMVQJbFALTDDNGNWNlBdVKvBHNMMIDGNCBbGJQDiBOOHGbBXrCAXKtCBURYFAHPAEDZNIHIBWKKbIFKUKDGHFRUbERHTUIUHJPAHIAOMWuCKSCVHxBGRDPMFMIJcBwBMgBOGcCQHSTUvBElBFnBJTWLKBHqBKKMLMBIORCNKJgEsBGqBZYHQAAZMIDfeHNZbUNDLNFLMFDNQDBNJJEdDHKRFHMHQSANKXVdAPZNBJgBNFJSJGHBVDHRHNVHFNMPEHBLKPAdORYTMBSKDUEYHaOCMNDNkBZULHFTGTBJZMDRLAdSCIZO5BUf2BPSTGFTQHKPCLRDKZTIJ0BREAVNZWTCJLVMBWRUDGCEgBICiBnBOIaJyBHOJ4BrCmCzBIpBIFOGcjBkBdmCb0BfFPRDnBU_CCRd3DvBLAXMIPTFnBd5D5F_BhCpBdhDT3BKbMfoB7CkCvCmBfDTJLZnBHDIAkClBHXLbiBiBaWEoBDQIGWVThBGfDnBhBBLefjBTfHBhBJbFlBV_BjCIV8BdyBLIPANFbbRATIPgBnBgBZCoBfiBzBQHUAaGUQSEMDIPO5BShBoBLkBBXhCZVpB_BrBzBvBvBdvB1C5BHTvBS9C2ChBqBrCkCvCmDhC6BnBcxBWlCbyBq0D0WaCqDeoBkBMGK7BQLBLRRFRFDZAVVtBHFRbBVRnDBHGOwBFcQUQEAaGGyB2_CqvCKEGFDJEJQGSAEPPRHPKnBAJJTVDPKFSdkBlBOKWAKUcFMEQcBaNc-3D8PCTKHVFAFcVPFEJLNtBWlBKXW0BgByBMgB81DggBEWSNAMSFFUURJVrBvBBZLJdKXeDQGMqBJU4vD8vBESYeJWUASISlBFtBTNlBIW-uD2UNmBDsBGIcMQHKPETATTNBNmB88DqYlBGJBDLNIBQEIiBeCKJUGMKKQEBLJPUhBCJLJIHiBy5DgJFADOAQKIJGKOyBN8BSJhBdDDFANPQJETNPAW22C6MWFAFPRaFKNHhBtB6Bd8BXiBWH","oyBigBsf3FiCpBWnD8C5BgB9B0BzCoBSuBA-BaqCuEuFpB8BdMZCSoGF-BRoBjBmBzBsBzFkEnBuBxD8CJUZECaHCFJzBMzBeeyBAgBLaCOwBmB-BgC-FrB4CJiCdmBjBUJO0BBmCCuD4BwBSKUGkCPmBTuDxFMNQDSG6BkBMOaiCOMwDmBmCyBKCsBNKCyB4B6B2CGoBHoCAUIQ-C0C-BmCICgBHEEH8CGOyBiBIMIyCGQwByBGQKkC0BVBRDJOVKcFOCceXLPETGFDZOfJPMDSUUDQTKBkBQWJUhBGhBVbpBBBPGJcQ6BGaMSoBEqBLQEgBiBrBJNAVS1BgBjBDhBOdTBJToBYUBEZEAKaNIEISJIEFQlBoBFaGIIAIFKhBwBxBQJWGEJBjBYpBGRDLRFaVKIIiBIBGXaJiBlBIESJMADbNLHVLFNCVSDBETMLGZDFJDbO5BIXH7BzBADSD8BOJLpBHeH6CiBUABFNNGLUDORZRdDBHYVDQMEMDGLFRENiBOOMSnBERKDCXQQEMHaUCIGCIZEASKQSMQDGXIEIDIRQIMBUGUFSNMLPlBWVCgBDW0BSyBeGGRGAcaHoBfKRCPPDFJGnBIJYUgBlBKDMZAHNJPGDVJJJONIPAFINZCdFJbVkBMUCOFCJXVUdOUDKEOGHAZYeAMPIFMAGMIuBTBNKDYKeJWKmBEQFDPZKPPHXILmBAIOYJGJNGLhBMVETFDLiBRGRHEFnBNVZAJIJSFaEQFEVSjBJJJBJCNODNCPfHUXgCTeCBQfKHQOCiBDQCIGAKXkBDOKMIZIDKIJWYKJJGHcIMFCFDDJGTjBBJKNSFYkBmBNKCIKSBGHLhBGFsBBGLBHVHTdGANJDIFCPJLoBPQPXeVNfFABONMLdlBrBSHmBbYDQJUhBGhBYHGFJNMFOCKIBMEGQLRgBASiCQJkBCKIGMbeALWKODYJWqBFKVPJChBKGQJMWJOQmBNW2BLZFSVHdNFKPDFPFCLVCADULZDMBIJPBBLIdPSPJLQRFHLAjBJKN5BUGIFUBENIAcUMFEhBQVJHCbRLDfJHGJIGKaMnBaJOPUtBFNNNTE5BZfEJIDUFOhBYrBShBB7BRBVXjBLjBJHPGrBlBADuBaoBIsBkBiBEgBUeKQWQBmCvDcRFNEHKFQXWHAPXJOLOHqBDUJWKIDNFKPSHUAQKyBpBADlBKbNLAILRZXQNiBLFDiBHGlBEGPRBFLB5BDFLJJKfADNKLODOGWXaeiBMKKISUDAROAGNNbLJKLNDJJBLGJKKAVhBJENdARHlBaJODAFPZRJfCFKDeQEdBHFFZDFLATSVBHGFQBKIAQEOODkBiBUIEFBJjBhBBRITEDOGOkBBQUCKPFbMZMJgBJFQbOBUQFSGZSF-BYVSUEceFJTYjBIVHPAJQDwBEkBHKCBKfsBAKNDXmBGQlBWpBOJKAaLCAYIGaAkBdIjBIDmBAuBdEGFICKmBXAFJGNhBEHaHCHDJVBHFBLUd3BTPJARUXPHQAUKIASJFPKFcAYIMAMJDJKLFHhBCbNgBAYFGGMLARJLRBAFcVKMGFZ1BMCQOiCKMFNAEJJDEHGISHAFXDiBAAFjBZPGMXBLLLDKDAADTQFJTHHNhBSDMNCFRORAbWWMPNPYIADbF1BWNArChBhBXnClDjBTpCTRLxBzBNANMhCwCT7BXvBdVXFFX5DHhCIhCHHEVjBzB5BDRItCDR3BhCJRVtCdb7BfXGhBYTAhBLxB0BnBSLOvB-CLONElCdNCxBsBPElDRNGf-BLO5C2BtCNTsBLgCLMPGlB-BB-BSWS0BawBBapCoDNuBNavCiDpB8BBUMoBe2BMQNU_BmB5CqBjBEnBDVPVvBjB5BfVzBZ1Cf3BApBJhBTjBlBVN0C6tDslCUUaGAVKNiBNSEDNZLDPENKJKBKKSPnBRKHNNNCJHBPERLAXMVaDOIOKLGACIJkBIIYDMGHMLErBDLQOGQFAOJK2B65B2wDMDWKRsBjBmBoBAqBHFNFDEdQPQGKDBTERKFOCIRPHZBPITJDNTAHECeZYkB4wCs-CWDgBQKLCXLhBRRVEHmBTEZRZMIkBHUCEYIKDKRgBgqCy9CAEQSeIOHGZSRFfLCRDfNPuBCKGCSJDMiBi0Bm2DTNJEHUTGTNbWCGqBCgBMYDiBIInBNLENNCDKU2jDs2BZfIeUaIU4CaGAKJDNVNS2kDukCAOMgBaLBVOjCHPHCPUoBurDi0DJBHHBGMOOEaJGRWJUMBTLVDGZEEPfSLBAWGDUOe4oDorCUEKFGEAOEISEEFERKHnBDNVPHRSEM","qXkb8DRkBxBgC9BmBvBuBGKNMGEMHEEJkBEMIKSIEGcSBCFDDKMaJDCGdYNCFDDCVDlBkBTAbHZRtC0BfQVE9BkBrBGJGDKDsDM2BAeRsCZmB8BOkBWKSGyBeoCEYNapBgEAQKcSSqBO6CQsCUmBFIJsBHc4BGcDURGXyBByBJkBVuBZeFgBIeiBwBOmBEgCDaCqCKmBG-BUsBAIrB0CXOjBsBPGJKtBQpCKNIFQrCCNCZQzBuCXyBnBiCPoBlE8CNMHSLEGeX4DCyBgBuDyBiCWkDOiBEuCF-BCSOMYEcJeVaCKI0CmEMqBaSiBqBdiCMGW4BYeFsBNmBEOVQHSBwBFWQGeFmBCYDEHEZMTkBfQVqBLYXiBHsBXINEfJjBELWbwD1BwBRcTqBFoCQkBBYT0BpCeJoDiBgCiBYDWPSDqBpBGfBvBSrBQRgBJmCB4BhBYOMA2BJwCVmCO4BSoCJ-BIUGoBa2BwCkDiBeHKHWfeJUCML2BN0CCagBWC4BWaYQISeoBUEOMIcDYIQBKJ0CHIJBjBGXIHEXHjBUREZFlCNTELKHStBPpBDVbdFTddRJELBLIHELDXIJEVSdWLQrBOPBpBUbGfFJCLJZCNILDNGLJLANlB1BDLVRHOXWfMNCBrBObiCrGWbMHUAMX-B9BQVqChCGTFNMLGlBOPyD3BqBFwBTqBfadgBdMD6BL0ChBiBHiCC2BOWJSAJjBLLXxBMT4BTqBlB0BjDBfIjBpDjB7DhDrC1BxCbdN5BJxCbbDhBEpEmB9BDzBLtBElDsB9B4BTMrBELBNpBCrBjBvBVN_CjBlBpBZRPFTKfmBVmBJIPAPhC1BzB1BlClBzBV3BtDpEYTOdAHXVGNBVYbKXDHTLFJRhCKVBNlBrBZtB7BzCXbZPPbRAZJrBpB9BhB_BrBRAdI1B0BlBItBJnC1B1CnBZIlBeLEdEnCHPENKnBIlDvBRA7CiBZO","-jC0Cu4B0BMqCmBYWGAKGEQFKEGaRJSCGSPcFHFREDHEFIARLKDWICBDHQCEHGGCHQCQJFPGBAGMFFIKKAKRiBeREHKHJDKLDFKAFJALMTBOUKEAEDCCGHAIFGYBVSEGIDFSFACDFDFCEQcAFBGFDFMLGIFBDMQFDFGBEHHFOCCHFECHKDBJRMALGHDCHSAHJDIBBDGBRJMAGVDHHABFGANTGZGHFkBKCDDCDOFDJIEMTCEGDAGJIEKIAFDIEEJQONYLIBIEGMBFUOBFRKGCTGMIJLcOGNCOOMRGAFYKIGHASHFJCAEICCOEEBFOBGHaIEHPAILBHRLEFHAEBBDGEBJEBEUMNDPHAEHRFKBYCDQKJFQCGOJBGKBBGVGCOFKGGKAOaaCeNHSGFGIKDKIEFCqBDGdGHMEGkBQGADFCJKKQAMdCYGFGEKBIPKMgBAGAOTAQYLOPAREFPXZLQCGBAJLEGDFFgBZKKNOAQKSMHDMEIBMKEDHGHQHAULYkBWIHGCJZALKDAOECIDBYGUKJDFGFIKiBDHMEGGBReIMvBCDKFCAHHDC-BJQCGNHFCNYMSEWFDHeEGLOCUKUKMDNOQDVGFGGBGIMFEAGGMHGMaGFYDHODFJILBJEBUMAKGGMCQKRBUFCBMeKIWEDCVGUGECLSUCGNedjBRMKKFCSMEKDmBGBOPQCOJkBYaBEHQBSKaJILSAWXGPMFOdVlBdJLTFEAHJEJBGHAJLIQdLFAFKFDLILGoBKIGBGNDRLZDGFFBEBHHALInBCAFLCBBALIGLbEVFHGESlBCDCOEIWZaLcZEZTVBNLHIBQIDFGECPNfMHHMOSGEIJFaEOORBKKDRMKGIBDMPJFEGGFCGODUWLsBBFJYIEJLVCRIPkBPOLBOZGVMCWGJIBJOAYWlBaVQBaKoBVKEWTKBLDNOLCORJLOFCFUMGKOFCGPIWEiBNLDJEAHFAOFsBOLUHEGC4BlBVAGFeCJNIPKYIBDKEIMBGHIGYFFHALKQKGIDajBeCPLKBELHVhBXgBMMBEGEAMJAWKBIKJDFOMAOJCHmBXVFRLFxBSQOeKFUVNeKKWAkBHILEOHYSKIMQBgBJKJGTFbCPNjBCXONHkBGOGEMAYJFKVMFIGY0BgBKCMDQTALQJGHMAGRSJECMHKIMgBMIUHILEPQDDtCEHMKILCZMFGaFcCOQSKHUAIFAZWdUEUDdlBpBjCbbCnBcsBSuBiBgBCOUSGSMKUlBkBdGXTDFZUlBAVRbjBhBbNHHaMWPVLlBlBVGNJTBADoBIwBPSGEDIbANHNZFHHIFkBQOLgCfuBMGGRFJEPFLCrBQRODYGKQNBkBQrBH0BInBILRiCCCGJBaGEAXOgBEKDQIGQHSEIkBIEMiBecLEKaINQBGVgBOQJJKJEBIFEAFFBXcPIIIBGMGODFDEBEIQIiBJIOOGGQIFCHSQEFCLKYGEEDFBAFIDPLFREBEIDLEFKEIDQaGJAHGCHNEJIEAJLBDJFSFHCJDABHRQEIFIBJLBLQCJTJQFGGBLGCKIgBZRCDDAHJDADNKDCADaXMCKJECcFKIEKGAKKCiBIIEAMLMBSNBFbRNIFDOPMFMPDDNERBIPAHMEIBDNeJYRIAIIIDINQGAMXKFIAKGIFKCaEKuBFIEBOGEKFHPQZKHPRRBALHFKAMIEHGEIaKCSHFNUZiBFEIICBPcFYdEBBQGEBEhBUAIoBAOKIHKDGMNIPAFGQQUCQFeOQAFPMNJDDONLCJgBrBTMlBDADMBFRHDNGJLKEIFYOQAFQMEGLgBHOPQBDMJEDIIEBIQAcQEQLHGSEEGAYVICMHKAQNeNGJTNADiBQNMBIGKUJefWRfFGDeAEIiBOgBJOEILCNQJFTAJFJEPWbADPBNKHFAHYFSCCaMIKXQNBFRHQAiBcIJLBLlBHBBGFAHHLAHIVCFBTXBRIBMOkBOOBgBEmBtBCJJPMVFVSXKCHIMMcVUEEEEmBQHINDbHRfjBFvBjBdC1BXEjBnB3BrBDVClBDX5BnCJFfIlBZhCTFFXrBrBVPK3BmDVMZIVArBfDjDHbfajBSxBInDclBhBbTEpBRZeRcHIEBNXRpBrB9BtB5BbdxBTTpBR3BlBzBXBUDKpB0BnBiB3EyCLSNkBPOVIZHLEvB0CXW_BE7D3BvCPhDFzBKZMjB4DHKHwBV4BSuBgB2BkBOmCMhB4BnB4DNeCYLkCAiCJqBNOzBWHUCUiBQEM5B8C7BwBnBkBxBctCQFMtCqB_CWxBHTNJbNPlBZhBhBb3BjBpBTnCOzCAZDXPBJTNBnEwBxCChBGBanCsCJcAgBoBoCCmBJO5BwBvC0EhBqBPKxBE3CR3CHnBNvBfbAnDsCHaMoBBGpBazBWEKgBUwPgoB6_CUJBLEZUbIpBLcANDJHGHBLPOIOAKFEEShBIhBQJBVKNOAMFALQLKdJVMHKAGGPCBEAMKMGCIBkBpBeBJTHDELJ_BP3BFHHGNAhBFfbLnBLUDETALQCSOEIWBSFELhBDGFBLHCFpBLPNDGCYMOCYHXLLEHLNJBLKNCpBPLYZMUAOJLODERFVKAGJIGGFCPLKANZXCFONKARHHDSbNHKERDFVCJGTAbSCICEEDEGPGAKaMTABDZMHRNGRLTBFNVKBOhBaBkBePQNOEHGCGHAOWTJTCHUPMfQdGbkBCKJFVUhBQLOdEHQCGFIFAAEHMEKHOSEIYHAJOLKQmCNoBScKeByBHWESMIiBGmBacMQQ8BEDGOaYFwBA2BMMQEFCCCKTMGEOHKCBHMNCIFIIODKMFMEDPeNISMJGNdDADQHEKGABNKdBJWDQKaNcAIHECAFGGGJBUTAAIKEaDFPGFGOGdTPWEOVgCxBQEIHeJEGfIECSDGGKHAJSfKCEDOBLpBDCCeDGTDDHKLyBgoByiCUMEOKCBLMdDPLDPKPCFGJXTIXCKEKBJGPDAIGEPEIKHIIGoBNgC21C4wBAFICAHICCFDFJIBBPQTGNDPSCEHGAMEESLGIGACDBDKFOAAMIDGDJFGFDFKAAPkBinCm4BhBBFSFANMDIECYDBMNQOUOCEFHHIVFTONMDa6tCyoBYeGCEJKWGEEFMUSDLbTHTXRDU05Bg7BWBSNeFIDANXCFFlBICQS6uC8qBAE0BwBKGGBBXZTFNNDsB6oB8gCQKKBUlBHBPUBFIJLDTILDOBADNATIAEOABGGGIAAFMKY6jCo6BSJFJIPDFjBQEIDEPOCIGAIJmBy4C-xBICDPCHFHPFHGPDHEEOOECEGFEOIAAIEADJEJQ-sC40BiBCFHIVDEHJPKNUUgtC-yBBFFEDKJEDGKQKDKJMZ","2Nk1BALUvBuBtC2BfeXuBbyC_BoDnBoBJOJsBXwB_CkCRSX0BBoCPINaPsChBmCvB0BNUFSCU5BZfD3DIxCB9BEjBIpDmBvBMjCiBtBK5BUL0BGkBOiBWaKgBBmBLmBHQXcrDqDduBhBelBWf6BFoBAiCJejB2BbqCCYKgBcqBSmBKsBMgDoBsDoBgBqBqBKSiBHcAZqBjBqBjBsCAYY-DF0BIkBYa-BsB4Bc-BURsBP6BH-B3B6CV4BJsBVgBLeBYEUaiCMQDeUEgCmB8CiCiCegBkBwB0CgDwBkDuCkCqCmBeYDKToD1CmBpBkF7DwBpBiBjBQlBG3BT5FWBcLoB3BlE9EZlCB5BPpBuClB4BxB2BdgD1CmBVqF9BaK4BuBeSoBK0BAwCcyBWcWiB2BWsBUOmBEwBJgEnCMRLNbxBLlBCRkB3BqC7CMXMpBmChDAZXpBRvBRVC5BkB5BOFKJK7BSnBqCMyCzBKNe5BMFgDQaNUTKtBUlB0BtGEjBDNJL1CtB1BlBhBC1BMxBdFlBZTtClB9BpBKdeZMRShCFrDKpBf3CBpBNlCeBLxBI_DZvBNjENNTFGhBBZnBLlBZpBNVAXEjCeXErDA1CLZH_BK3BzBXpB9BxBlBvBBNJPVJtBlBNhBF5B","4UmW2sBhCMhBaXa5BkBbInBErDuBPQFiBLKEOFSnC6BtCqCLWcoB2CyBiCakBkBMEkDFsBGOCsBiBkBSmBImCEGOOKIWIgBEsBPgCCmBfsCX0CPcXaJcBiBGOcWMWLoBC0BTWjBALIRuBHMpBgBXkBtBqBFACSLUBoCO0DCmCBMVCPZXJDJGPXBDKLIDQzBkCbDfTVG3BsBHKEWlBiBPWV0CXEXBfOFOHsBDEuBiBWKiBCyCaeEgBQ0CcWLYbaJWNUbaZ8BfeCcOKAWTMD6BMmBX2BGQDiBZeLwBUSDQNKAwBUkBBaJiBToBrBWFYGMDqBjBWDkBUWeYUkBQUSEqBoBgCASd8BDUM6BF0CIQsBoBMSYqCKSwBoBKJKnBMdKvBePmBHwDEgCKuE-BiBAiBFUVwBxCKFiBIYLiB_B6ExCmBjBqBzBGNEhBZvBBbUlBS9BgB3BElBS9BlBJhBRlBXPPFVEfR5CUvBkBxBjBE5B1Bb_BP1CbtBHhBOtBWhBGRChCQhBsBhBSb-BhCUdGVCXHRNPJTBVEfgCToBV0DlBgFLSCkBOCXkBtBUpBItBIPKFBrBOfkC1BYhCYXmBhCOxBObSTwBhBcbazBERF7CjBjB3B_BnB5ChBhBVBVSPIpCEtCNxDnBlBFJhCXhBVPpBrBjCzB_BNlBAXEpBYVC3CBnCJVJFdEhBPvBVZ5BnBpBnBDHCJpCC5BFhBKXOHNxBpBbnB1BtEZvBL7BNhBLVPJBNfBXJxCnBhCrBlBNpBYbaZEvBiBPWToBhBkBlBgBTG_BCvDuBtBMbCpBJCoBFkCEOWOmBDeK4BiBUsCMKoCsBMMc4BSwCgBiBcUGuBNwBpBeNiBwBgDdOXYdSTEHgBBgBzB4CpBiBzBQNQUyBMMGiBPBVIvBN_BHdG","mXwxCAjDwBNKdEAWIUgBeMkBX6ERkBPyBjBoCbeTgBpB0C9CAB-DK2BJkBVkBTmCb2BlBONApCWxBEJNfRzBLfNzBpBNVRvBTXDLCTdE1CNzBRrBHrBN7CrBnBBZMlBkBd4BJEFUG4EYmDc2BCSP2BTAVKfGnEsBrFQxBWZQtDqBjCmBZI1BHpCZhCFB8BCUmC2BzDmE9D4BtC6B3BkBlCsChByBXuBNsCEsBQwBEoC6CuC0BgCeYeyBCiCGa2BM6EgC2BI0BQmDAYHgBXgBEqByBiBsCQ0BoC8CoBoBIMEgBBiDFWf2BIGCwBOekBiBUIIYgBsB0BqBUkBuBsB2BFUIqCK6CCkDdSAkBOeUiBOCUFcQGOMIwDWoBJuDKoBsBM0BgBwBOqEToBCUGsDkCoCa2BOaBWHyD5BeBHVYtBKJgBPuBjC2BxBObJrBfvB_B5BrBdqBnCgBhBuBT-BxBgBRuBSiBPaRsBnByBjCmEjEgBLGO6BkBSeiBgBeiBcsBSOQsByBBqBGaUEUSUKBOXUlBenBKdOVWROHmBFOVcXiBPkBJmBnBmCfuBNwERcLIXPpBnBlCzCtDxBftBPzBjBPPdNVPpB3B1BzBjChB_CRrBNHHHbSWeIILpB5CdLtBGrBPZDHCCYTInBK5BeZEZD_BXvCxClBPJRALMVFDZDTNXaHELFWNSrBLVZPQDaYiBDgBGMKSUOqBKLD4BsBiCecqBQwBCYFwBxBiCjBqCC6BYkBIyB6BIQMEAcGOOGgBDoBM6BrBePuDwBMO0CiBmBGkBMcBWJILDPZrBBXZlBBN5ChCvF7CXXRHRPdrBlC1BpBnCNFnBlCNTLHhB3BfjBNxBNJzBlDLrBNPPlCX5BBVVlBATLnBCTPrBAXPfBVHJNxBBZRdAZTflBVLEpBP_BAvCV7BjBVBvBjBNRRFLVPHpBjCdzDBdGtBFpBIdGHkCVILQzCINAVCFWASHWbGbSbWlCYJGJMDIIBUOLUhBOFDOGMIGYPhB7BPNtBEzBLoBs4D8uCfLjDlCvBX_BPVIVeaagBUQesDyBeY6BKmCkBSEiCZEPDVfVnBRW2oDgqDNFHLRzBPHtBBa2CCWUGaMiBnBY24ComCkBKWSlBtDJNPJPARMAOSOkBONYQo5D60CIBALJRTR5BXPEoCwBSu6Dq1CQHITDJDHPDRAFEMcIqpD-rDAxBFBjBoB","ySyE4xBxBUdU1B4BLGWyBUkDmB4BY6CaiBW4BIkBE-DCQY4BGeLaxB6BTgBRoBlB0BdoCJyDOHajBcPoBJkBEsBSsBoBoCoDyDkCkBI4CCgCKuCamDccQGQDwBVenB0CJqCG4BFgBtByB3BeZWJwBK8BDObwBAcKUWemBeMOGSL4BEiBIYeqBuBc2BGoCVQAwBUcCsBPcXM5BkBrB0CgBYac0CEmBFcUAsBJoBACXOLmCtDyBpEiBtBQjCQjBQTOlBclBoBlBuBxCE_BN9CJhBS3BFvCrBBvDkBTCvBDxBP9DxBvBZfX1BRWZgCpBILO_BINwBnBINUtCSXcZOFoCJIHK3BSXsBfGLKtBUN0BRKJaxBMFOA-BOKFczCWPcWmBsBgCeQMcHmBVoBlCYAePsB9ByBlB0B1B8CpBgC_BZjB9DlDzBpDJDIXBTIPE9B8BpDDJOIWAL1BPPBJMCIF-B1BWHwBFiBKWSiB8BOQsBMKA4C7BDJEFeAOH2BGgBDWNIVIDBKIIBIqBNFEFSXSAGQFsBlBuCpDKFKEQFKLMfRhBHBCZKZJBPaGVPOALSPSBObQ5BkBpBSLgBBFZGVqBNSNWBULIACRcXGPEfRFPanBS5BzBZR3BZvEjBxIvB7CXrBR7HzD5Cb_CJ9MkBnDJxBNhBRbVZpB3BjFpBnClBvBbTVBRGjBevCuCZUzBSrCK1CU7CuB3F0DpD6BGSMK2BaYeO-BWoBcmCMiCDsBPiBPWxBa7BYKcD6BI0CO6BIQiBqBKIUEFOVInCgCTIhCOrBSlBYZcT8BbkBjC0BhBSVGDaPiBayzC4tBQKmBjBatBHRHEGMfeRbRBFGBsBKS","4MqZqXzGuGxCoCWNYaduCE6BqB0C8B4CmBqCiBqBWQFeEaBeQ2CTGFMZOdoCf0BzB6BpBeNO-BgEesBsC4CasBKcCcHWJUTOFiBnCQ5DoDEgBFiBCwBDkCCuBrC0C7CQ1DCnCOlBOPMlBSLSHYPSBGUiBDKIQPcHGWQBCEMMDAMLaPBBG4BwCK2BDuBV6CCkCRuCiBsEI4BGQOEKeIqDQ2B2CgCYI8CHaLWIgCB2BMiBhBcNOdmBDqC-BwDF8DgBkCKcDoBbqB3C0BhCUNiCFuBPmBZqBpBOFELSCSIiCgCmDemBU4BMQOWCKnBO7Ce_BKvBiBvB4BxByBlEATHRTdpCnCdvBhBZPlBe5CFvCEvEkB5CsBjCUzBYlB6BtCOfHlBfjCDTJtCDvCJpBflCfnBTrCPjBzBjCNvBPrCd7BQJcjBiBjBmBZkChBWxBEhBcHqBXyCjCgBvBYrCKTSPOFgBZ4BXyCVWLqBhBuBxBaJIRZDLJtBxBJTVlCNpDCnCNhBoCfwBbOJUbUhCAfTxClB1CdvBN_BLVbZjCdPNHVtCmB9DwBhJ4C_BQ9FchDUhDmBvC0BxDkD","uQs5BsN7BJ7DfvBDhBNjCrBbAmBqCGSBe3B8BpBqCHkBFGLChCDjBY9CL9BP3DkBjCExCgCPIvCSLIb0BJMnCepBAHCJOXBOWZehBsCTW_BINDpBnBLBpBaRHPOTLFA_BoBJ-CIM-B0BekCDOJOrBuBBMW0BBKlBmBBKYoCCgBpBqCNqCHGtBMXmBVWtCYYDUI6Be6BmBmBQgBc6BiC4BgBoCSiCEQEaWuBcgCOkBMmBE4BDgDUmBEkBFCOQW8BgBGODSb2B_B0CzC-DZ-BKIDWMcIMcyC0BuCsCiCwCgBsEeKHqBNgCjBYTR_BEbMR2ErDkBAmCsB8BWiEIkEW6BDgBJejBYjBsB5CsBpCa3B0ClCOVF5B9BnDAtBOpBmDzDEjBUBeH4DH8BRkDnBWFQJUCScUCIkBCoBNsCBuBGiBaoC0B8BWwBWiB0BwB4BmBUYMgBMQiBQ2BG2EjBwDhCKPgCRyBH0C1BsBtBmCzBmBrB-B3DFJpBNJHDVIhByClBSTGRGrBAhDO1CDxBUrBM1BqB7DwBzCrCHpCVZdpBrCRxBgBrCInC1BnBPPPblBpDRbjC3BJVBZIjCBdP7BDXGdiBhCIXBZJVnBvBJTF9BNPnCfTPvB3BPNjBPPAjBWpBoBRGxBHPKPQpByBxBelBQXEbAjCbPALGJQJIRAxBVTFXGTMxBoBVG7BJRC5BmBzCNPEfgBNApBTTDXEZK9BoBjBkBbqBfWlBQNMVgBLMRG7DlB","iTu4DgGvN8MjDmD3ByBrBe3BcnCSnCIlCApDPrCZjClBtBfxBpBnBrBTdTzBftEJVJJPAVYxC8E9B-EtBmDZsBdkBrCkC1C2B1BY9BQZEtBDrBNrBV1BlB9DxDlBpBvDrFlBvB7BzB3CrB7E1BzBXjF3C1DnCpFlE9C5BrDjBhGlB1BRNYpBqBNWfYFYBsBPgBCOoBK0DH6BqBmBUiBaUGQDKKgBSYUEKeGyBNUMYWMaIqCBaEoDmBqCMJuBJIHcBULiBEgBMgCI8BsBQYMAAkBYEmBOf0EbyCVeLkCU6CQcKqBmB8BYQG0BUMaESFYNmBqBIWgBoBmE4BmBYaeUkBCyBGQMMuCkBkCUsBWJ4BNqBEmBMQEqBBYHOwCkBgBFWL4BGWBoBbUFkCe4BqBkBGcFqBnBiBH2BkBwBYkBiBUGOAMWUMUWuBiCWkBgBmBJWQ0BEIQICIFSTWBcSSCEJaTO2CqDSsBeoBqB0BsBqBMyBMAIFQdadOFMEWOcgBsCaQKemBBiBMgBICkBDQJuBrBwCjBiBB6CKqDdyBA-BUuBG2CgB8E0D0CaQDYRSTYNtBrCKdiBZIpBFlBZPbZT_BZrBzCxBT9BvBXZFfERJDLB3CiBEYDkBL6CrB2BFQFcbahBczBkBfMDTjCN_BAJIVDVbTNBRGJBLLHDPEHDDPbVNZXLFNKGSJWIuBLUPYDAbKdNjBVTLlBddpBhDGZQjBNpBHxBFLHDZ1CBRGbDfG_BFXdjBIBGLAFFCBFJHIPLbOfqBXiBH2BFqBJgBrBHpD0BzBiBJCPIHGTHZjCrCf5BuBzBW7BYPLnBAnBdXpCtDDZKnBLJ","wS4yB-CPDrBjBrBR7EhBhBA1BchBkBFKJmBvBmCP2BX8BTYLKLC7BZfH5ClCvBLXAnBlBVLlBHnCqBCYJaBUIgBjCavB0BOUIcIDNUMUH-BQevC2BAMEqBFsBE0EOkBmBuBewDW8BHiBhB2BHeKWKGDoBRwBTiBb8EfoBHmBXwBJOxC4BNcD-BKsBAiCHYXyBvCiB5BoCXUJM1BsEDQCWFMnBgBdkBFSFqBEiBGMJYEWmBc6FFKLoBCyDUEkBOiBMQyBoBiBiCBO6CcyB6BgDkC0BsCAqBIaYkBkCoCgCMcQkBYoBQiBgBIMMiBccgBS2CeQDcZY7ByBvB-CvBSFQA6BO2BB-BNoClB2BRQAOG0BgDegBgDsCcMiCT0BlBUCcbuBawBEerCQDWe4BW4EkBwCoB-BYIDkBxBWPqEZwDjBoCsCOCKSCLYLyCJyClBmC1BsCVwBboBnB6ChByCtCcfMdGvBF9BOFCXgCXQRShBsBPK_BgB9BDZV7BCJcfCHTpBCLiBnBKVb3B1BnBFLEtChCZNCtBWJBlBlBZPxBRNArBULBrBpBLAJIhBkBJCtBPJClC8BtBJtBqBZB3BTLCtBkBZM9CLHhDODuCjCoCxCsBjB0BrCOdyBhCcjCGjBNbFlBAnBP3BPfAPtC7DpBnFFpCFTXvBLlBnBV3DjBhBO3B2CbYpBExCPtBIfY1BW9DiCXiBDOMoBFuB1BkBnBKZetBQTYnBmBNYAeFIZGrBBjBKPFBDGVC3BITYTDNQrBEzBdhBZ_BPFiBpCnBvBXLHHPtBhD1ELJdANGTUfMZBTPBRGnCH3CRlBbxD7BpCX9BP9BD5BYnE","qU63C8EvB4DdqDXsBCmCWB0BRoBjBMViBcGW8B2CCWQSJUEWNUBWOqBBSIQDQBkBhBqBEkCNMJOLoBPehBSdwBFkBLQGmBFSNOESFScQUccWIiBuBwBEiBOeAUMSboCPOFSUgBAUImBBSCkBHoBdeEmBISFmBNQJkBBUKSDULQnEKPSXEnBPVAVGRNFTpBPXPbxBZLpBnBXNdDfPjBDRbXVhBChCHhBC1CSTUdDxBSHUZePMvBM_E3BJHVrBzBrC_BpB_CVfBzDSXFjCZtDXRCtDiB1CQTDjBVhBSXWfQxDCbGVKXedkCBaEyBJ0BLSTKhBoBdEPQTIlBItBVO4BgBiCGcEoDMqBEwBiB0EmDyFBUEMSkBSsCA0CGaSqBJwBpB-CrC4CVqBnBwBhB2B_ByBnDsD_CqCRSTEIqEiEYUDSLgCxBSBsCiBUEQBkC3BKAqBSKAkDvCQBgCYOBgC7BOAQMuBwBQEgCXkBGmCgBSOmBsBMKQEgCdSA8CoBqCvBIAWQURUKwBfQCyBuBQGqCLOJKPmB5CKPSRPZcCKPKByBByCjBOLe9BOJ-CXSHgDtCwBAeDsErBoCSwDMoBbQB-BGODGFIpBwB1CiCnCAjBFVhBjCLPgBBGHItCOX0BZoBCqBJgBvEYlBgC9BHjBMReV-B5BSJUB4BgBwBEgChDUVGZUPGRoBAFeEQqBSgBqBOFMGIDGXJ1DflGA7DETMNDdKAsCrCUpBSVmC3BOXQ5BKTSNWDqBCenBH_BCZQxBCRHTNPfTRRLVBVEjBQvBmBtBcxBgBvEyBlEF_BUrDDvBN5BX9BVRLVlBErBHnBE_BL9BbvC1BVDrCDpFQTFxBvBPJzDnBzEvCnBpBLXfATOjBsB","uK6mBkOnCmDxB4BhD8CrBelI0DpCYnCM_BCxCRPsCDsCR6CB6CFyBP4B1BkErB8ELUAWQ2BpB0CrB6BjB6B7CiFXwBP0BJgCDCGWUAyBhBKsEmBEkB4DsCQMlCZnDQVgBVkBFgDA-F5CeD-B4C-GwEcI-CxBGfsBrBOBOORiBFoBCoBWgChByD4DiDlBB9BZxBpBK1EHXTNpCU3CdVEFawBsJwBmCUwBF2CIUiBDIPUGDQ5BURcCgC2BgBQWnBkCoBiBqBzByCKGQ1BiCGYkC2ByCWgCBKQkBEekBhBGxBRViBkBSkC-B2FwDkCmByEkCiD2B-GwC6EcgF8B6BM6DMqBDgDZmBDWPoBnC6CrD7CpEftCTXxBjBTZZ5BRV9BlB_B3BxB5BnBhC1ClFRbRLPDhCEdH3CxBSjIA1IGzD6B7ESlBiBnBIRU1GMvC0C9H6E1IgCrEUfgBdIPGlBBrBhEKxBAvBFpBL7BdtCxB1DhDxKlKzB5BlEjGhBrBdfnBfMsCDmBLqBjByCsByaq0CVrBA3CV5BM1BHfnCvBnCjCdGzByBLsEuC4EZexBMiBsBeQ2CDUNeaWCQNSpBwB4Zg7CRRVILsBhBS1CEnCyBXDFQYmBJMeKaPCWMJMIGamBCmCzBiBlB2BXoBDcTfxBWmLspCV-BGWyBNmDMcXMjBPP9BF1BZXG","yVk8D0KjBBnCIXLvDlDlEtCZT5BhDNPZPXDpBCXIjBWzB4BsBqDsC4BsB0CjCuFnB4BlBKPDMPLFjBMNLEZdKNhCVYZV1BKbiBhBN9DBTUlCdNlBNKtBPnBUpBP9BEdJQPFPdEhBTTiBVPPKZRajBiBRlChBIPnBTHnBWDd9BzBhBbBLlBjBSTqBvBUPoB1BvBnBCqBoBxBkBrBErB8BK8BhCwES8CdIMXXArBkB3DuGjE8CMSfoBCOZOZ6BrBUJQYBAS9BYrBV1BgBzBTNW3BWhBsBiBuB_BIfbVgCjCONsBdIFoBlDXvBqBVMrD9CNQRIBiBLWaoCXMXiBaoBFO1CIhBhBpC6CdQlBnCEqBvB4C9B-BnBeRmB9EmEQ6BQO8BGSKdIzBPTcNoCfQJOSOQgBeIGcMUOHwDWBgBEISQDwBWKMYUDCQDSLGDUPSOWSBYJSRSJSGIBLXUHERJDIvBLfGXIOEaKGYECKoBKeWIOIiBeSKRIAYcWEGMaYsBCQqBwBELf6BCLUWMsBwBiBNqD3BGOBQHKXKPqBtBwBBekBHVgBBQQGoCKJUTMPJKQFUEQaKLMhB-BOkBnBHRINWMcfEROGGFSCeFSuBI5BCPiBvBoCAMXqBT0BD-BJmBGeYQOcaAMjBDbOEOYDKMKVeQWOGcDLXGHEAIQWGIDGPGAIQQEaNOHTTMBMVIBAGayBsBK2B-BkBIOU2EqBsEIgCK8DuBSQmDQsCHgF_B0Bd2BzBefoB5B8D3DStBKrBHrBXFHhBazFDhCR5BD1BQ_CC7BRrCLXjBxBdjCbhJFTXhBmB7BaXiBvBsB5GMZenBmC3BUV4B_CgB5D0C_HgB1ByEekBCuBJSL0BxB2BnBiExCuD9BmBnBuBhCyBjBmErEcReJgEsBsEKYISSIEgBBOFGDKZIjCyB3FS_CK8B2_B7B8EOduB3BEnBO4PswCCKLM0BqBPpBONXJ","gYyTo7B3BwBjBG3BH1CTZoBlCoGb-CtBqCnC8BVeJSlBqFdmBTSduBSaESSiHW2BiB8BO8BBuBPqCEqBMuBCYXoFGaUGQOciB6B4CWYwEyE6ByBaSuBSqBE4BDkBSUEmDvBmDlBuDI4BJaNaVBZHPXRThBzBYxCnDzBNjBzBXNHbDBLIBDBJXXRlBrBhCjCDTXPDzBENJNhBLCBWNCnBhBNhBUpCDPKAOMcJEFDNJDRKhBNAFiBLoBnBIEIWYiBPmBAKQOMLCZbzEMjBalBBTLRbJFzBOjBSLKTeVMTSKIMMHMbWHWEWLCHJHgCFGHGzBKVQMIDQXWNIV4CQMKaLcADXEJUHKKQeSEGhBSbgBCQHeZWAMHKVgBPaGYTChBFNbNCVMNMFCIIAMRYHUEIJiBHKJWFsCtCmBLgBAwB_BIRIBAfQdGhBIRKHYBMUKKSnBQXyBfgBLcBKJMBCRMJ-BAWFGKIAMfBROPDFETGFXdFjCEZJhBe1EGTKJOrBFJTAVdNAlBlBDZGdHTMXOhCQVSHUhCaRKAKQGDCPKHIdAbIpBMFaQGFGlBILMFNTMFARIDIUGDGjBELKBEVMLSAaOGBFHKLIDICChCQFqBxBKAGQFgBQHCTMBELGBFLGJGBOOEPJDFXQNAPICOMKBIJBLKDSEWOSESOCeiCZZXNnCvBjBdrCJ9BJJTKHOIaJENJBhB1Bd1BhCRxBI9CLb_BDZJUhBFTvCUxBpBZOSQjBO5BgGBmBSYFYTQOURSAwCTwBnCDDiBPGDYLGhC9BfMdPIWJGFJNgBtBOAsBbEWSdwBSICM9BgCTGPJZuBnBMNuBJGxDPpBY5BBXWlDFtCuBRAnCOpBSOoDqBrBcPoBFeEUMKOsBsCUQoDgC0CyCUKqCDgBIPsCpBuELiCDIPIXAVPRHrDJlDlBVIVOrDsDnBajByBdgB3CuBlD8B","uP6I0wDiBBaXOpBGxBOMW2BgBTkBAQLX3BgBB6BnCToCC2DHiBGMyCOEmBWM4CCEtBGTMHuBOakBeBWnBUVe8BrBUEMSaSIwCIFKlBCAaoBCcH0BrCRVLeLELLKtDHVRNINSGyBDQHMVPhCVChEkCALONKnB2DpBNf2BN4CaWUKcoBEWJhBJCjBfvBf7CAPgBnBIGMoBFOMeFWaJ2B2BCXUTEGAmCUPQAOceOOFMrBOsB0DCU9BKAA-BQB0B1CGGP-CUuBaPKOKAFvBYiBKHEfQdiBjBwBuBcNIVNhBCVgDJuCvEHdQdIzBgBCkBjByBXCVTVYnBJnCmBPGVHpBJNRBMfQEScQgCULiB1BOpEd3BiBpCiBnDB5BgB_CQzEgC7DV3CTP_C0DfaZDjClCCVuBdQlBRPR_CXZDbE9FGd2BtCIbGlEfjGyB3DO9BD_BrBjEV3EvDoB1BM1CMvCF_BXnCHhBlChEnEtCnDhCpDrBlBPePMnBMvBWrF8CdWrB0BVQtBQTOvB4BZMFYNKvCSdAZDZLpBjBhBPjBMrC2BVGVDTLlBhBJgDJcZyBzCuDdgB7CiCXWXgBjC-DxB2DRoCJ-BFwCA0BU4BY0BuCoE6CyFY4BS8BSwCHwBjCsG1B4CdgCD8BrBHckDIyBAyCNoBlB8BG4BMaqB0BkBoDM8BIiGgB6Ge6CqB2CiD2jBw3DkClBONSKH0BJSpBOGkBMKqBVHqBGOSIrBiB6DfURvBfITWbIhBoBYiBEbvCQGMLIlBFdnBUW1BEnBRxBGzCDLXJTQFeOe5CyBPBG0BOYYQAKXBjCbjCQjBeHSEeiC6I27DgBOSAapCQLUMcgDuBNoBUSDGNJhBQNBxBQ1BFR1BL1CYPblBPR1BcdMVCTbhBRHlBaPsBZOPcA4BkB2DEuBeqOoyDxB0CMWSM0BF6BQOFLNR3BPVNEVoBHDO5BFR","8Zge8FoBf4CbBUVQzBU_BqBRFRKvGUGqBwBHqBWE2BkEG0ChBOEQUTINcJGpCDdYBKkDiCJqBLTRDXRtCBjBYDoBfqBpCqBpBuBZMD0B2BiB8EZQKYqCNFnBtBVEfmBrCIhBOZiBxBuDHgBsBkCdFVdhB6BB8BXgBWK_BKLQ-BHDSSSPgBIUkBsBMeqBaBuBb-BTZBNGPzBPHdNAI1BHdRuBNKHVTJVERSEWemBLOQWQAGRFfUIyB-BIcdgBCcnBFLGMWSQPIiBSUBQNHpBiBVoBGrBoBBWGaOWMKRYCgBFSnBwBGOKGoBHCLIFeGiBPQIPcIIWBMPMtBQbHtBMRQFQEIUAONYEgBDM6BDYGQSlBKISrCRbGNSEyBPJPCzBlBpBUhBFNGPUCMaKcHYQgBDwBSkBuBYSHI0BqBYEXGtCjBNEWeDG7ChCAjBFJtBJdCGYHUK6BMBGRODBgBYgBqBGJYLAXPjCRd9CQZpBjCNHREBiBVqCCmB0BgBGOHGPFLOEMgBaSDGPMWaOKMCWeH2BBQZeKWTOIAMbaSKMS5BGVSDgBSFCIJyBmBKKQTsBNCJqBeAWMF-BOEyBRcICdgBjD2BXKdoBEANTJ6BlBXhBDPiBJLvBalBMDMKISFmEKa0BQuBcHNGdKLcQMJD3B-B7BHRWlBEnBiD5BqBtBODoBGSFOTmBxCcsBUSuBbc6Bd4BRGVPFREXTNlBuBAWYiBAoBPW7BOQnBGrBXQjB8BfWHMCUKUyBQHT6BZqBuBQiBuB6BeANNDXgBZWKSb0BvBXTpBMXJPfGJwBViCkBkBDWRJrBvBRoBAXhBjCzBP1BMHHNLDTIJHERoCbAJzBRPL4CHsBNKNUvBKFIMFeCMSkBFUYKcyBEYdyCEgBOUuBMeaEJH9BPjBQAUrB4BUoBNIPc3EVM9BBvBqBpBfTbb1BBXGZMRSIUqBSOWJ0BtBMhBBhBOKOe8BCkBSQFOCABlBlCbrCd7FJlFJxBf3CjBrBPjBBhBmBlCGtBHzCZzChCf_ClCnBf7E5F9C_EZdZX5BlB3BNvEF5CKrBM7CuBrE8COsBSI2CoN-8DWjBgBPsDAwBO6BLyBGuBJmBf0DTqBjBeCoBHIdc1BmBfkBvBHZYTHPPQJPLnBPP1BVffhBFvESRDpCgBtDKdalFyBPedIhB6BzBiBnB6CMsBiBiBgBMaqBSIiC8K-rCsD5BEdecMHe7BKpBBRhB1BALdSTbrBdRCHMcWIQFWPKRBLRDWpBYPoBfCfkBNsBYeAbgBUGIRYCMmBka6qCFkBEgBWSkBCCMJGAKwBQKLeMEDHVTTbtCLPZLTARIWqqBwnCQOHWoBYSEiCPOVEZLThBJlCMkBuhC69BHiBdeFaEOoBoBaGSdCnBRzBJPLDOLGPDLLDZGBMcoHgsBfQP2BQIuBGOZYPPXBbGJiBTPFXGTOqB4Po1BNPnBNLGOaFSNEJOnBKFGUOgCNkBUCGJOMGWTBdrBJBNcRY2emsCShBkBToBCHTRPEHHRLBtBSf2BKGcoD06BYKAdLL_BSPFNGTUBiBOYaFMJIjBiBAWyF20BZDtB4BAIwBHcOcPMjBBRVXJC","4OmuCkGcmBvBOjCN5BhBxB1CvBbbuCdCNPT1CpD_BbKV2BtFb7CyBnCkCxCnBpCkBvCQ3BzBI2CHU3BKrB7CjBNNcCmBsB-BDoDRiB7BrBrDwCvBlCvBUvBbhBEHYkBeF4CIesBiBOeL2BnDyFBjCfCdgBtBgEzDkGZiGEqCoD6CgER8BatF0D9BlDnBb1BMzC-D1DeT8BxBYxDK5BYPiBYiB6I2BsFZcVW3BwBWwC0C2FwD4EpB-EjC2DmBsEGqBSWyBzBYPoDzBBbtCbHvGUVWUmDgDkC4BXQYXejDerE9BhBE7BuBtDiBd2C0CtBRiCOmB4DgB8CgC6FWuCnBsC1EwBJF4BqD-BQ0Bd4BpDkCbuB0EAQqBuBL6D7CnBXbnB4BPkCMuDkCCzBrBrBpD1B2BV-BATnB2BXsBwBwDgBBepCwCsB4BiBGqBPJuCtBO3DdrDsBzBoBfqBsBSyCRoBYlE8B_BTjBoChBgFgBeiBL4BtDkEL2ChBoCzE6BzBRwBUWwBGIlBuBLeQTYWUuBSqBJb9D-BLYnBzBrBsB5BhBtEKlC8CwCmBAqCb8B1BPXlBYtBCyB3CxBNxBOQ5BXRxCMrD1BtBzBCxBsBV6DQgDuByEMiCkB8BIOOCyDoCY2EyHgC-ByCOqC0Bf7E1BtBRnBkBfmDwCWiCGBMjDYtCiBpC-FvKgC5C-B_DZxCAhBUd-BtHuCpGW1CKrCAnEanEE1DWxDzDFhBHXPbbtK5DtFXnIH1DLxDbzF5Bc8EspCAhBqCHuBckBXEvBZdjCbnEwB7BVZsDoC-BkDQwBnB","8W6rBOX4CVIbfA3BfO3CjB9BMPLbUsB-CwCMXiBpCkBLcGiBwCHrBkCAYkBMqBXoCtC6CzBK0BuBQqCzBMKDuBLSrDQjCczByCDwCI2B-CewCRUUUJWhEUVWKNkCwB-CKyBlBTtBCcSAQ7DMcmCoCoCyCuBmCMuBPORFvCUZ8DjBFe9CoBakBNgCTYjDiCnF8BUsBoCwC1CRSgCrBiEdTNjBiBJGVnBjEQnCNvDPTTC_BiCiBtDD3BtCjC7CbhCFhBOhB8BFqDfiBG_BX7Be5BTjB7FpElCPWmDsBmByCuBBStBK7C5CPBJcoEwEyByDfDlBlC9B3BpC0IdhBFhBAzDcrBBRT3BTBpBgBNpBsBnCPhBjBLrCBIoBHI3BdVCjBiBkCIQYNqBdXHIGasBiBoCIQsBF4BfwBvBKAQ4BWAQ_BQRoB1B5BTa4B2E7BpBZCxBmBPlBBT4BrBNnCsBjCf7DE7CtBOJoGPW7CEIvC1CuBDkBuBoBhB2BEiB0CSPgBVE7BRqBoCtBJLKlB7CT6B7B0CI0EkBzBS_C8CyBWoBAmBVQzCBLMS6BaQqDd4BjCmBVQmCT0B8BmDb-BMmCqBxB6BThBtBBXWRNrB3BhDuBBoBnDiBHWeHgCYKXgGoBaoBCmBcqBtCHjCOzBBrBPlBGTiBNwBtBsBmCxBIPeKsByBMSkBxByBsCgCR6BvDSWqCFwBIWuBeoBNGOhCyCAceiDWYeFuBhCeP4DC7DqBnB8BxCgBgB6BbAASqBsByDWOgBTa7CYfc4DsBYcfWlCsFekBqBAWSwBmC3CZ9BUnCkBHsCOMW_BoBHuBgBAcqBPkBQwB0CkCkBdWiCkDuIvF4CxB2ClB2CXyCN4CDiDCyFM6BIwBS4BgB4BoByBuBwB4B0FyJ-BsC0DiE4BuC-BoCsC-B6FmE6D-BqCKB3BEpBSxBe3B2CvEsDvKKvBBbdjEd9CpB7C1EhJjE5G7BnERlCC1BIjEOlDYjDoBxDqB_CsDvGmBzBmBlB4EtDwBzBkE1FqBzCOtBKvBErD1BvBVBVIlCuBPGLDXXPrBIxDFZPVXP7BZxDsEboBXwBbUvBG5DiB3BE_BB7CLnCPrGrClGjB_DxB3EzB9DlC5F3C1CvBnHtE1CvC4B0Og_BOSjB0BHmBYKyBdjB0BGmBuEK3BlEA1BrBRAPsBC1BhCMVpBnDBRafBPbrBnBO1B4BeiEI-CN-BYLIY","sIi4Di6DRvFmBrCHb_ChEjB_CbvFbtC3C_ClBrDzB9BzCjF1BpBXnBnCzGjCjBP3EhI5IpN9SXhCzC1D9DrKhF7JpBtDRpCpEzID1BDA9B8BXQrBQxEerHXxBCvBM3G2ChHyDnBOVAbH7CtBAyBFsBJSjBiBXkBpC-EtEuHnBsCjDgJP6CZyHHWlBuBXqB1BiENuBF0BDwCD-JXmJiD6BiBKqCBUEUQUe-C-FuBsC4BiCmCiCoCuBUYckCWc4BqBWckB6CoD-EoCmBOUGYHmDEWUeWMOD-BpBUFUCqD-CcSeGgBHwDvCePWBYGaQ-B2BkBQoBIsBBqCLqBNUNIjBoBRUTwB7BcTmCXgBX-BrCqBhB0BdqGnDmCf4BRYRYpBgC4BaiBmC4DyD4E-FkGScgBqCoDMeIiCcyDG-DPyCT","mIkvByYPTTLpBvDKxBUpBGdYdIjBWbcHkBOcBUSEeHgBboBPEHDBbFLRDhBDRKPUGMcOoBGGOHkBIWeUQaSwBB4BHaRgBION2B3BsBD2BOBiBhBeHQR4BPwBTcdSjBAPQFQ_CbNKhBMTaVCPBjCmBtCQhCL9BiCtDE7BMxBhBFlDORBtBjBLYjBQdE_DrCnBnBTDASVEtDrBjBmBASJEHcHKbOVbbMTWSQAWVYAQWWKiBBkBNWcgBfLFGHeKa0BgBuBgCIMCQJQIWL4BRoBfgBLUVZXHdKkBcagBAKTBKKU4BSCiBHsDEgBSIKKkBMGYDKKMNaLO7BBJ6D6VgiDDHRYNENDHQxBEZaVEZUIMKEaCNYrBHVGLFLGAGIGkBKYOKBKLIKAWGKgCwBBPPRODWEERsBZhBbULEJDLKASIIDaZOHUhBWJGP2BVQAELJNNnBLADGEQTkBJEJDGjBtBaTSLekB6uB6yBefQnBEdZVZHXRdLRNHIPADOZiBhBEIsBmB0CiBKgCHyCm0ButBO0BFaISMAEJKHaHOAAJKLFLGRJPCRY7BYDCZIHGJDpBSfF3BKLRhBANFCRQNaAQDSLGAILYTYGGE4BNuBlBwBDONDgB0KqxDJVFtBNPlBSL2BOuBFWCMQEKeMEWLiBxBELBLaic0MZMRYJcNGCOaSWTiBlCQLAPLdJiBekEw6DDDlBQVQ7BDHSAUOQKCUHUBCNKESbgBTiBoSwqDSFBPNNVCfTBFORZCHDEPhBEYqBGiBeAKSQTY8jBYBMIcIIDOGMKGMBSzBDPHFlBHOmiBujDANnBYrBmBgBKOCMFa8fwKEhBNABSfXNDPQAMGCOJBMUagBH","2IgQirBNoGGyMxBkG8BmBPuCwBqCmDhCOCMyBgCJWqBmBFiFvD6E7HeWK0BH6BXqBuBKczBUqBiBYYJS1BuBxBLpBkBPgDuC2CeeTQ-BeAkBTMjBfrCUfkBgBoCA2E_BkBImDlB8G-CCW5DuDE0BeSgDBATnBA6BtCwBJyD4CgEgCwCuDmHmCuDqCccK6BJwBZUfBXfjB6C3BsBH4B-CjBwCnC2DjCgBlBFvBlCzFGxCSZmDlB0CnDFxDf_DItEevBkC9BMtCP1DnBxDkD5D7C3ENtD7DnBlIrBlD1BxEX9C8B_EuHxCR3E1E1BtClCjKF1LhE7BfjC_BrBberDjBvBQDqExCFTOPqDnByBtE8DpCcSgChEyECgDxGafqCnDc_DGnCqBS5CmBjCeJqDqBpC9C_EmB5BPIgCwB0BzB0CxBDhBbRtD9CD_BnBlDuBlCCRLsC4ByJqLyBy4DipCnBkCnCA5CiClBErCtDxBjBtElB_BcpBsCwC2G2BtBWWcLyCMiBnCmBaSVaYK4CwDScnF6ClByBG0CtDI4C8XlCpBRO0CgC","0KipD8C9E5B_GXzEuBpIyEpCWlFLlK2BzUE5DD_Dd_EYxCEtBsCHsCuCuLwCkGvBiE3CgEhFwDlDqBxCaVyBOqFcsCmJkKmBsCH-GrCItBwCTqDjCuBrEqGG2FJ6CxBuE_CsCrCItHXiBuFZqHA8G2QiD4PlC0FH4BIsB-CoDrCgBHNpDB7DS9DgDnL2D_G0ClDiCvBGXJZVJxBSM7B8B9CsBhBoBWoBVuByEqBAMBHjCWnCwBtBwHhCkCB4E8CmCFcYf0CgD-BPyBGWiCUwCoCqBpDdrBN9D3BjBUlBYRkCSZnBtBJrBGZYXdBvBPjBCR2CfdpBuBtEU2BuBcKxDrB5CfqBlBTrCzCoDvC2BpDFRnETZvBiCxB6BR-BlCoBWOLQtBNdpDzDWlBiExDHnDKzCwDbWYO4ByBkBjCzGR3FejBkDGvBqBQe4B6BeMeLKdNZhBLgBpBwBAvBlDApBqBesEJ-CUWLtCjCAXyDRbdjD1BqBlB-DoB2BXJjB3E7D2DVwBfYzBpCCbPHvB2BMgCXsBvBDhBvG2C5CO","mH8pB82BGnC8BvCJ9EKhFP1BRLhBWrByD3BWlBNhCvCrBD5CiBfTQjBE9BqBEMXG7BjBNexC2BlCelCwBhBUBf0BuC8BsCeePOnB2CnBA1B2C_DgEzByEa6BhCYxDnBDbhCUhDSpBsCnB2CM6BTS7BfVBjBQ1BXdjDnB7M6D9CkD9BO3HsEnCCxBb3CWxG4D9B8CEwCUiBtBiDhBeSiB1ByCbsEOkBsBEGhBYFcYOqBVwEE8BcUWkDoBmBS2BnB8EiBkBCiCL2BjFuMxDgGtOuTiE4ByBoBWqExBoDrC0CHqF4CsBoI0HmCgB-FXH9HY7D0BvC2DjDiInEY5CsCfDjDpB_B3BlEyCnEyE5EwDzCgIhJtCHhCrBpDlBpFhEpBjD8ByjCyuCwD0BgD6CkIuBqDoEgDL8EpCsB3CfrDtB1BhDpBtDvDtGnCnBnBtBhFE3CyChIC5D7DczDgCvBiBbmCO6BxC6GrC0BnB2BtCSVDoBsEwD4CUijB-iBnBlBNUgDmEwG_BQXGjCNVhD8B3BnB","8Hy2DyTvE3H7BpEjD1CjF_ClCVrFmB_DIblBvCrBjDqB1BkCvCelJWxLRzFqBhIKdWhDHIiDXqDrC2E9E0BDiDvB4GlBqBYmDnFfpBuMrBgCzFyEtHkK5KiHQenB6BY6BxBoBoB4CeYmBImBRtBhBQ3BqDUblBiEwCsGDJgB9CqDlByCzBoCHkCS4B0ClCmDdoDmDsCeuBCmDtCgBCUuBa5ByBL-C0BsB6C4BkB6BXAzB1BzCrC9CfTAlDOdgCEaPQ5Cf5DSlDkBhDuCnByC2BSJBhC4ErH4BlCeAOgBiBVPRF5B0CxCM9BcvBpB7COfHxBgB3B0BvBsBdeUFwB8CjDwDL4BXgBjBJpBiB7ByI_DqBlBiJ7B0BwBsG0B8EQmB8C8B-B-D2BgByC4E2FD4BwCGwC0Ecf0B3KiC_G6B3DrBhC","qE4VkxBtCpBvD5C3CP9BlB_DoBjGmJf6Da0DiBsB0DuC-CKgB8BwB6BMyBxHiGdiCQ-DgDHqCuBmG8EoCyDL6C8BPTlEeMOoD2B7EiBMNiEnEgIBsFMkCkBEyBiDCsB1B4EGuBamByG6D-BGCxBT9B9BfxB3CkBpGyD_GKqCxB0DJsCuBQgD8DuBKrB7ChC7Fa3F4DlHmGxE8B9BiE1JwJ7K9CtD5NzFZlDc9CGpD3DkBvEXrCbkC68BuJDyCWwC4CW2D4BqCuHH4LYqEmE4GkG-E2Eb-BlBgBzBEzEtFlLJpCY9CsCNuD5I0CrJrB9D1BXP9BnBrB7BX9BInCepCoBxDkD_CwBfH9CvC3DtBlCA","qFu3D02BiEPwBvDJtDtPnc3N9SnD-B7DlBhDcrE2GhDuCrMGvCqDpDqCzBGlBnBtCwGnD6CHiC4C4BOgDJqDpDyErCYnGuG_F0ChDP7BtBbtCzBLXoBckD4B0B0BRwEgDqH7EqBqDpBgGlB8B5EuBpGA7B-C3BiB1DzCwBtCNzBhDW9C9BR5CuBxBVxBvDjCNsEhBiBxFWb-BOiCzCkCrEcrB2BS2BI8B6BQKwCuBQuGlBboC1G6DoBuChBmI4fjKsL1CyEA8BoCY-DlBuGQoEqC-CuPtGsHI8J9KmG9EuJ_EwD_C-K3D","-EyJypCsIoHgLwD6HwEyBmFhH0LrGqG1DuCrDqGeqESbZhCsBjBuBmD6CJwF9BqEjEgExBoEe-CdgEK0ByBdoCSkBmCoBoIpT7CCvG6EvFOnEnEpCjB8FlDgChCsDdgCnCAvDgCTMlDrC1C7F7J3DzHP_CiDuBgJvH-CzEyGiG-JyBSqCOhC6EvGuC1JoFkB7BjKetLwC_GjC1CP5DiB5FVzD1B_BlEAnKwC3coJ7EiI9FwNxGc_CjDnEhC3K_CxBmCTkFuB2F7BXrClDf_DR0LWqRwFgLM4D","uF0rC-EoB9E5CGtFqDnIFhEd-B4E3G-C9GLzGlExIuBtRKlKmBYyEH2FOuFuC0CmBiEUOgFsFqI4G-BgEhC0EegD4C-BAczGuBpCiCvH6D9ByBf6BwBY4Bb2UtDpBoD1BmCnI6HKyBwCiCc2BjDDlC6B-B6BKqDfoDnCsBtD-EIkFfuB5C7CZIb0CAuD9ByBtBgEtCyCkLgFoGgCuDLA7CrB9EOrGqDxE0DnDsI3E-KxI2DzB2Dd4IYgFdU3G8B7CkHrC2GvBOlE6BlC2B7Fa_DiElKahEvBzD3FnH3BlEH3CyC3EnDlCVtD","yK2_C0tBwD5BuCAiElDoDaVtBoBtC6CoBCZelBsB0BkBFwD9BcjBChBpBL0DxB9CvBvBnCnClJEjFexDavBHHjGdZnBOnDhBXb7BCX7CKrCUhGkE9EuG1CoBxC0E3BkCxC-BnD4E9B0BhB-CMuDnB2CjCeawCmByCKmDrBiCduDXuJ9BqElE-D1CmBxL2CWzDhB3BExCbhCExDVtK7BfWjGJ1CfhClGzGjDjBd5CvHhCfwCxCDnGhDnBNpI6HtHgC1BmFOEgC0BkBoBgB6DoBB6BqDHqB3EDSqBFmBfUzBiDsE4BYaBsBVqB_CwBxBElBqBC0B4BOpCiCUoCzBOWQRuBORiERyCwBuBuD4BkCwCuBIyBqCCoCyBqBFWmBqFyDYmBtESjBiCgBqBqBImBgBoBmCLoCqE8DwDegLmE0JmBMoBnBuBO4BcjBqBMN7C-B7C2FlCWlBuBPwDhExBfDlBwBZMvBuBdyGvR2C9DsCAkCpCwCNSRKxBsBUOdPnB3BHARgC_BkB8BeSiBNEnDMdhCpCV7B7BLATyChDoCwC8BZa3B1BvBGvCI86DujB-BKGpCfP","8Fo2C2BpN6GlFmBP8BhGkIlEuHnCsCrKiEvEEJyEpBoD9B8C1G2G1RuLnEmBKuF9CkChF6Je-HwEyBSiEqD2FiF_FsDzC2D_BoCHyDmC-BAuDtBkCiBoBmC1CaQuBPwD2BgCmBgD0CoDtB2BcuBmBA4EjDoBsC8CD2EhD2GlBWfxBlD0D1B8BnC6Bf2B8C6FrDuKdiEjB2CnCX1DuBfgEesDsCAchCQrB-D9BQOrDLlBzDmEPDD-EQgC2Ba4G7EuCwB2BdSpCVrC_BvB4EnESjCB5DlFhEjE9H3CxQmBtGsB1C2EnFyLvGsEgB2B5IXjLbhCpG_ExBxC1L_DxDPiBygBw3DjEuDoCesFFoCqBwBTiB5CHpCzCmBRpEZtBWBYxBdXrCMlCgCqBgDa61C4sD2B5BMrCjB3DtBzC_BQ9DyE2BOMiC3C2BZsCeYuD9B","2LmtBm8BJfjBvBzChDtBjBPhBjBSRCzBzBbzBpB_DnB1HTjGF_EQjFJ1BqB9Ha3CQTCRFLKHDVKJHRhDgDxCiBzBAlD5BRfXRhCtC1BdtCJdRvCxCRmBImBFiBxCoDbmENON2CPsBGcJuBNUB0CoBcWASdqBbkBAWRwBCoBlBiBAiCWuBrBYHqBjBQhBTYHHezBcCcUgC6CQsBKyBFehByBL4ENwBzBgEvB0BZKRAhBVTpBNJNEzBVKgBLuEgB6FTaE6BN0HhEsExByEnCgChF2DvCqDlB2CGcUWqDqCkD2BqC8B4D4Fb-HpByF7B6EN4DrByC1BmE9BoDT4BOsD6CNoCSkCCwLB4Fd-CIoBL0ExC0CZ8DO6CgBgDGyBH2DvBBR9BCArBsBAXfgCfYVDnBrBiBbKZJ-BzBOXfP2BrBiCJILCzBWRHRTLVqBdYfEVdQR-Bd2B9BQXAPxB3BFRMdHRIZdE7BgCHVY7BGjDIlBYlBFhBhBtDJpClBjCYxBNnCnBTxCrCRXFpBMhBmBnBPhBhCnBDPGPYRKTNpBjCpDrBzDS8OmeWcENnBzBrBHNVRDRiBgCO","qFupCAvEkCxJ0H9FsC_BIzQjE3EHvEY3DEnHxBCiDwE-EXoJpBsDI0BduDrEoIlCyC1C4BpBDpDvBvC7BAwDiBWbQI0BoB0B4BwD-EJgCrCyCN2CwBoCoCsBgCUuCA8BmBmDTmP4DyBecsCKbuCgBsBwB0FyBsDQ6DyBwDcwFB4BfwC7CyEmBe8B2CmD4CsF0CgCJuF7CwCbiGGjCrJG_BmB9BkCDX9EezC6C5EuCnGgC1DSzF0CjH-BlIiB3LzFrIrD3C1ErC7ErDdfJpB2B9D2D9EsHvFoD_CqC5G8FvGG3C","0CopB0C9TE5E3CzH6ElFgJxDQDkE4CsCoC0DmByDWuDAwIuMjCsJD8Q8E-B8CwEPsHqEmE0MO-FgHvE-XvDoG5D-GxCoCSmC0B4DoGoCcKlFiC9CiD3HgBvEP3F7B9DtCL1HOpVkD5W7DBrJgB9JvBrHxPG","iGi5B2DlF1DNgBK6BZoBNkJfkD1B6BhFJlBYKwB0DS8BkBsC-DQ-FwBnBiByBiFAe6BpCN1BgBoB4EnBKhD1ChCjDTqKhCmL3C4IlD-DrCalCjBlGiF9BWvBEjEjDtCJjF2DjE-InCkBrBoD5CWpEyEJ2CgCgBmELwBiCGuCoBoBGkMmN6C8GFmIrB4IOseyH0DL6KtEyR7NgEhCmE5BqGGWtPN_EyBnC3CxPc7Ld5CjDpBM9BhCpCxD_BxFjBPgBGahBcCiCjCSsBkB6BAbyBc2C_BsEzFqG_ESlFvClD_F9B3PvBzEjBjJoBlJhBlDjE1D3EZxCatBkD7CkCpCF3C9B","-BgsByDtI2BzHLhFiTnLsWOiUdsEqFxCwIrB0FwE8GViG6HuBgImD2B-L1BtBiD2C2BsBlBuBlF6D9FuC5M0D_DH_EzBvDoBnFmD9Ea5D8IpIZhHsElYxIwDYA08DgBLuFY0O_MtB7BvG6C5DtB6BxDoE5CA3E9J1DpFkY","sF-uCytBzB8BrBGwB1CLpBlBiC7CmB7FJrC6BxCBjC3B1B1CvDKnBPXZtHkIzHoGpJoFhEYnHdhEEvFiBjGcjB-DL2Ec4GDwIqD8BkBwBkFHgHvB8CewG-DkEyDqC0F4FiKwGmH4B0C4D9DFnDqBXkBMoBRgBhCoCtClBpBwC9B4E5BqH_EW1BoCJWhD0CFa5BkDLkBnB2H_DfRtEqBAXsCXAV_EIpBXuBvCmChBuBlCApDlBPSjB9C5BrCvEbKHiB1BJdjDA1BmBrCJzE0BvCC5B0BhD_CP2BNArC4BjD-B43CiwBGgCqGhBgD5C2GnDsEtBX5B3CxDJ9BtBlBLxCU9E2EjHuCpC2B9EsC9CFnBnC5B9BU3DwF5EuC_C2FvEkD7G0MtBY9BPpCqEcsC8BqCoDd_BuDQ42DAjJqB2DEyC6BgDJ4CpBsDVrCZMq2D4nBbgCqCUIL2B5FLC","yCg9DgoBPhH5DtOhE5J1F1InB2BzGmBjBwCnEmC1TsDzCjCpJ0CvRuBzO3DnFuBnI0DrCiEzBK5GtB7C1BpCsDlC8HnCgNS4JqB4CA8DsNpB8I5BzBrFgExF-C1C-IyB6VJkNwBmOmB4K0BoF6CmEWwFF8EUoF3E","kDouC4U1J_D1HpGlP9ChSnHvEHrGwLhO2Q1CsIamF8D0BkE6DiD4EkC2FgB0FNsG7B-E1CqE6E0DsHWgD1C4DrBiB7DsCrDuD-HoEwC2CwCjB4G_D8F2B8H2D0BkCsD9DblIuCnDmD2U2JyIxBgEO8BsBjBhM-BvD8EnFgBlE9BjL4BvL-BtFgHtMiG9XwGnL9ChB","gE8Z6KrDwMrCuDM8C6CZiD2DAuBxDiD7E6LcoCgCL2C7CMoBnDiEvCFrB6BciELyHnG0BfwCmDaiEZsCuCmBffvD2D1DVsI8BGmD7DiCiBL8FhErB1C6BsDiEoDiBgEtBiD9EwCtBmB5CrDhDVpDyB1F7CuD7CUQ5C2D9DZ7F8D9FsH3GgD_HsC3InEvE4EFmBpDB_BlDtBsChCazC7DjF_GoBbgCsBuB1CUrFkGqC2B6gDVqGQqFvB2EKmIiDzBsEwDW6B2CtCiCG8C7EgChBmB7FmCvCiB9HfhCgCA2C_BlB9FsB1C8CrBW7BVlBrEHV8ChCzBGjE1DhD7BIgB6ClCArGiDU1FPnB_CLrB0C1B4Q","8BwxDqnBgG5LrK9D1I7GhO1Q5U6M7GqKhD6L5Q7IxJwCpGPrDPhF6LlBoMpNmVA0UgC8JkG8H8MsJ-FPuCAuG-EqJ3PsN5LgHuEoSvBgI-D4ItEwNzXpEpL","wC8oC8rBrFjQmB1KxB_NnBhDpFenCyE_EyE1DK_K9DlFThB6BKsDwE8LZkGzKkJlF4CoJ2KqB4F_CiK7DkG5UuXtDqH6KsD6NKkEuC6JoLiIsDsJvB-LjGiL1DD5F3DzKkCrO7G5BmB1G6C7EY7EwD7IlBpH","uDmtDoBjLnBpRiMhLoC3FAltB9I3IUiGgNWqHhC2FnLsM1CsFXiFkBqGqDwKmG6C-GmK8BiFF6J5DiMvDoHqCiF8FkBVrF6GFmO2C2IvRsFiCpBlDyH1GAhE5BtCtGHlDkBxH0HxCpBX5DoChCwK7E4JciEoE6Cc4LrDsF5D8BrEPN1CgB3CpBkEjCzC9HHrFuF7PsO7PgDrFyBxI","6BmK2xCqOqOusBgbiLb2MjG-DlIDrLmElGD9RxCvNkIzBzK3SpB3FgCpFyE7EmXpMiB1D9FvG9L2BjLgC3TxBjIgCnI2DvYmT7SyKjIsHtHmKdoOiDiL","0Kk6CiBTVlBLdGMQNGtBCPFhBITMDKrBWlBXhBCFPJFAQFIdcNaJIciCLgBHqBJWbclCYZOPUBWU4CGuB8ByBeCwBb2BvB-BV8BS4BiBiD6CMsBWoBB2BPCtBYVWPWBOAOMgByBgCGcJWpB0BF2CTgBVoBZQJMJiBKWWbOIOBcOBaOcVQDgBNYAebWCWHQLMQqBgByBkBBaUQCIQsBgBYoBEeKSkBMyBqBoBsBmB0BGLoBWmBCUKkBiBc2BKEIDKLkBRGXkBjBoBHwBXmBpBMlCDXRbvBrBPbXJpCpCzBpDFVDhCRpBFjBYlCwBtBiCVyBFuBL8BG6BSpB1DN_BRhBFXlC5ECJDFNFZdDBLM3CrB_DtDbHVRrBJXTVdZNvB3BblCPnCB9BNhBBVK7BDBMJeaOFEJLFIJJDGPGHGCAMFMKSOVEfGAGZBDAIbGW87CgSCNIHUKSADQKUXEFQTNINiC2DkMPAHKHHGWDcJQrBcdRKUEUDaNMmBQSQWIQOSKOJSACNYZBVLVMFIdDbMZMDNnBXLXAJIYo7D2gCaSKNUDRZQbdRVcdHRgBGSMS","2L8kBmiDAQnCkBJOMKLU_BMagBESJUGQqEpBQGWcXqBMSlBQUIMUdQnBGAKKIBYTSlBKsBKFQyCPHYMM8DWhBeLYxBYPHV6BQOBY4BWLQgBKKOUGcW8BIQQUHFIGKmBZLayBgBLIJgBkCWkBYOHalClBaMXLZ4BZFJOTNLGRFRQBQZaJWXCRHLxBQLHOXBJ0BGBXSAMTCVLAENcZA7CH1CGhEyC3DYtBaXM1BHbG7EbhDMrCLZFlEhB7BU6BfPRhBERFPLJGPAjCczDClBRxDEVPbKfnBhBjCSBmBOeAYZgBDYGWXkBcmBEWFYKctB8CHARpBZRhCNpBE7B-BBadOlDW5BehBEGGDURcPGbRPIBNJBG6BhBOLOHkBSKNaBalBORmBLFNOPFDMKoBFI4BPUQfWEOSLKSyBeBK9CmBhBADMcQHOKGEMNYaAAKfQgBKHQ6BOMWiBFWuB4G0oBATKAiBZAlC2BnG8BzDEzDgClDS3BWPUnBkEdmBrBmBvBqCVSjH-C3CM_BsBNcAWKUkCqCWkBY8BwDAmBHsBd8EjBgCrBiBJSbYJcfUDNfQdqBvBMhBEnBUZ1B1CEfWZoBDAlBUfaW8BQULgBBSb4ChCaF2BnBWA0BpBWD6BEQUmCAkCgB6COaOQeBM6BeChBQZ6DoCGcqBSOWqBFOciCkBsB2B4BOwCmCsBUKaMDLHOZPHJRMHFHQDeaKFoBkBzCzErB_C3C5HnB7CZIhBZTCLK_B6D5BWlBC3BLXLpCxBdJvElC","wH4mDquBpCnEhB5EfbtB3B_E_D5BhCjBb5F1DzEzBxBHxGoC9F8E7E8C3BEzBLrBb5EvEtCpBdMxBHlGMmCkCQ-Bc-BC8BlBsD9BgDL-BhDanCgCpC3BpBTnBNhETdzCnBlCkB4COkCmByNaqEMc-BsB0C0D2DgIGwDSmCLsBSSiBHsDOmBuByEwCMsB-C4DlBmBF-BpBiBtBaTFA0BNcTSKS-FgCmCmB-B8BUsCgDgCEiBWMoByCIEiBJOgBCFwBamBmBwBWmBoBsBuCyB4BKBaMAM8D8BiCS2BqBSbKlCarBPxDX5BOxBalBE5BiBjB0CnBfpCevDiBlB-CxBmCtEqCnDW9I0BrC-ChDgBtCBtBRtBxC_CzC5DnBvDAtBMrByBrCuCpC6EtC4BBQ3D2CoYuhBG5BqBhBMjBSHelBkBJyBvBHrBtDpGmB9BInBJrBxB1Bf3B7DtCrM5F1GlBnChB2BmE4DsL6BuE0D4GmBkBiBZoCiBRhB_B3BelC-BlBuCesCI6BkCUuCNoBlCqBJsB9B3BgB6B6BsBmB-BOiBgBhB","qJmyBqCtDgFd6CCwBgBoEWgCkCiESmCtC-CpE2D1CG3BH5BRtC7BPbb3DjB5C9F1G9C1F5BtElCVbflBR1BLlDAnBMXWDiBS-D7B6BT2EpD2GhB0F5ByCb0EGoBxBBqBwB-D-B2C8B6FoFkBa-DsByDyDOgBwBgEM8CUgCK8CWJqBiDEqBR6BD6DXiC3B0BzDkC_CWtCHwJoIwDwEgF-E2BiDeCeL2EyBsGmDD1BO3DgDpEa1Cd3GMnBiC3CRrCnF3JmBP6DS-D4BuEJ0BeCtCKHckBWEuBbQMDyBwCmBgCTAtBQJ4CyCDvBwCGPpCaHaQLmB8ChBsBegCgEsERyBQ-EiD8BTSKmB2CiDkBsBFoBVGzBdlC1FnMftDxBPpBoBtBO1DF1BLtBVpBlBxD9EfbvBV3BJlDSzEkEhCAhBTdlBfxCWnFjB7IXrDjBvD5B1KI1CQhBiBToCKLxBXjBvC3C3C7D9C5CpC7CPnCpBSiBqRi1DzCXnBdZqBA4B5BEfmBFsBqC8DoBlBsE7BQTG5BeXUpBFftBC","oD2b4NL0D7CuBgCqKoBgRK6JvB4HpLqR7HqIrCoB9EjBkC6D0D6DSiDR4CxCqE0HkOqBpCiEWoGpCqCjCkCyD4DsE6NbwDQiCVuF8Cf5KxEtUHhDarC8DpEiGpDiHzBqJ5D4G3GwC7E6BjK6CpHlGvP_CY5FpExUha7ChBjEyCvLdrBiBAwB-BkCLkD7EwGjGnH","8C6VkV0BvBW7BGzDQ1BDlBlB5CTIX4EjCXrBI7CZ3CzBfpB3CGJLpCS1CP_CYTFOqJXsDqCqFY6D6BuB-B6CrBQByBkCyD2C2CkBwBsB-CE8BwCnB6EDqIpC8ClCkBBAtBbBxB7CzEzEnDlE3I3HmCI8CTmCs4DkO_DrCvBlBrF1F9ErDvCrBdDTKhB0CpCkClBGhFVjBEfOEmBcmDoFuLyC-C-B1CGpBZbARSP2EK2BhBmBO0IyKsC4BoBJaXqBzCgD1CSZCtBzDpG","gCoxC-IlF9I7FsFtP6F_J3BnD6FuB0HxIiIpG4B_E4GlDqB7BoGrH6FbqK_DwI3FiGciCgHiMsFqOqWmDiH2CoHkD6M8JuMlL6QvEgC3KwKzQuG5SLpK_E3KxC3KlMzL","iE-mBiJdjCLHtBO3DrClBLrDKvBhDhBXlCaIdTLRGK6B9BHEmBhC_BNIAkBxBM7BdEjBLJjBURDTbHGB-BnBXtDG_CrB7CPdM8DwHO8BzBiCJgBWkFViCrCqDL8CEoBgBMwC6BaM-BOoBBgCVoCjEQJUBkBeeH2BaiFcqJqEgD8B2BMYN2C5C6D7FQzCRhJVvDhBE8B6vCi8DUrBD1BmC1BCvCmB5BKxC6BpBJjBXhBFjBIdjBJhBZhBClBR1BkC_BeXaDsBTeJkBSuBM0CRiBH2BNUyC-B0BiDCH","2B2yDk2BgFjEcvHuE3ErLrOxBpF7R1JxEzF9MxBpEe_BjCPkCQuHxDiMnGuHyD-KiDoDuElCnBhDiHrC6HM8HgCqN4GoCgF7B-DB-CsCUqC4MsiCxHwBrDuC5B2De-FuGsEqNQuC5EmD0CuGnDuB2D6B5EiCCmEoD4C-F6EiBagCsC7CdjE3CvDhDpB0GvFkBvDdnF8B1D7BlEhD_B9BchDkItF2FhEpBahD5IHA4BhCwBiB4B3GAG8nD0mClBlCtBoB","ciWsmChP4cskB8ZyOlewqB3FlR3mB6IjUElH9cpEhGuBzjBjUvP6PhGsYgRgX","-J66C-OR9BVf3B7B7BxC1DXjHHpERzBfjDtD3BrBrBFbE7BqBhCBJUdiFECaoEpB8BKqCNYzDmBYyBpBgB9FrEjCBzBQlBQzCiD1BmB5BMhFKvBWlBkCTiDPQ1BC5BbvDpB1BfVFPMhBuBLwBWmGJa5BcLcjBFHnBRxBdzBZTVHnBM1C-BtBQ_BvBtBWEkCQwCUsBuCgBqFmEyD8BEgBNUTsCQuHOmB8BkC8B4B8E6C4CmCsB0B6CoEkBeaiCgBK8BuB6BsCuB4C-DBuBKgC2BwBEyBeUuBuC-CQ2B-BoBO0BmBmBeGuBwByCBmBacZ4FqEYMuBMT5BO7CczCoCnCkCvBUtBWhBW3CsCvDWVqCPAnBc3BK_BL9DGfqBvCOhFwBrCULeEgCc8BL8DvDgBPmG1B6HJ6DfyBBqCWHjBKhCBtF2BlFiBrBuE7BFlEUHDvBR1BApCK5EJjBTddbpCtBvEtDrCd3CH1BPdB7CiB5DLpDBlGpBAqBPI","iMwqCmhBzB5BlDrC1FjDlC7BlCtCTnBXxIU3COXDhBlEhClGxExBRAkBjBiDTcpBAhDvBhBB_GiCPiFTUzBpBlCwBmB-BckCYiBQ2BiBuFAwBP0CPenCoB_BQlBwBDoBUuD0BmEMmCDiBjBoBdI3BFTY3CCrBYQyBnByDBkBaoB-B4BMgFKkBgBiCFgC_CBfLlBpBvB1CVZ_CBGuBlBKvDlBfxB5D9C_BDBMdeTsB-FuJYwBiBsBgBcS6BmBQamBS6Bd-Cb0Bc-BHuDLO5CEhCSVWLkCWyCoBmC-BkBmBMA2CJefmBpDwCZ4BDcMmDYmBAkBFoBaWagC-ByCgBuCYiBaa0BMgCHeNyBvB8Bd-F_ByD_BwBDwCjBWrBCjC0DiBwBBoH-D-B5ByC9DAvB5B1CN3Ca_BNpCGxB8GiFqE6DgCoBwDW6BU4CuBcGqBPsBjCMtBHhBlC9DpCzCtCzBnDpBblBnB_BXhEEhBejByCFqBE8FiC6D4ByC0B8D-DwBdoBnBMZGpFOpBUXcJoEZaTUfU9BAnBJnBtCzDzC3HgDHmDWYSyCxFMzBgClB0CjDyBCNrB7CpDZzB5BhB1BDrC5BzBJvEG1BhDnC1ClCxBjBLfnCpBhBUysB8vBKb6BLUT2C8BF4BXuBzBCrBMPzB","iN8wDyLd1CH_CLdRZ_BtB7EvC5BF7EoC5CyCNCnClBzE5BtFKlCSCoB1BSjBEhCN9HF9BO3CCtCevDFpDSfH_D1DhBXH0BiByEiC0DSQSmCZGzBD7B-BVqGK-BqBwCQ6BAwCvBqCVafKvDQfMjB0BtBUnBLXNRtBRxDjD3GbnD3BXvBQ1B4DVSbE3BRbR1DvD3CS4CkHCgBTyB9CuEd6DJKrBJpEnDrBJJMBUcuDJclBD3BrBfLhCqBGmBaYUkBgDuC6BasCQOZsBGctBEnBoBSmBIM9BoBlBuC2BL2B-DhC8BrBuBF2BO-BiBwC2CsD8CsBQKTuBG4CB-ClB-BrBUXexCoBbkCByBKQQsBwDNWEgBUoCOmDHwCPWrE4BjBG9CCTURgCZa5CIjBM5BiB7BKnBaJUG8BYgC2EsFYmDgCsBuBPyC9BoBLWGaWeyBSyBKmBkBEMb4BbKZZjGKtBiBvBQJWE2BgBwDmB6Bc0BDQRS_CkBhCuBXgFN6BN0BlBwChDmBR0BNiCBgGoEoBhBXvByDnBMXJnCoB7BblEFBc_EKVgCC6BrBcDsBG4BqBmDqD0BgBoEOiHE2DUkBhBGbnBlEBfuBxDElCpBnDXlBfjBrGtFtB1BFxBEfwB1CgB9ChBvCZZiBglDiPWakBmCH-BJWhBeZO5BK1CPXR9CnDPdDfyB_BkCdsCMuCa","gO02D0kCNRRJ_BK3CtBxBrB3Bd7B5B1D7CddZlBnC7GSD2B1BE1BwBfyCEwBPPqBKwBmB-BeMWfsBDYQiDf0BIgBgBYDab4BPF1FXnEFnC4B_FG7DwCvEBhBJnB5B1CrBhDF7BW5B6BpBRpB_ChD_BpBpI1DrB6B-BqKCiDPyBJYRK3DIlBiBF8BWuEPwBRUbK9BBXMLYTkGNoBjBanBHNbVIrCVnCBZjBXgBnBSzBR_BpBnBNXApBdzBjChDhGVdZ7BpBJlBlB1CzB9BPJyDZ8BjBuB1BIhBYxCmBxCqCTIrEHfH1CzB3CjB7BNjChB3BCvBNVA_BahEXlChBfKhDmDpBKVFfVvBDR3BRNtC6DtCgB1BGBceiCiBgBgB4BGcMyDF6DFmBtB2CPKVDXNvFzFlBblBD7BS3CGRWDSG4CUoCCiBB-BNuCsCMgDFqCO4C2BkEsDiF-CyBQQXuBQcF6BnBAZaNQlBEbR_BwB5HoFmDoDiB-BeiBgCKsBlB4CtBmC_BiB9BQfqBFcGeqB8CiBY6DyDeIoDPsDGsCZ0CB8BN2HIgCOiBD0BRBlBmCPmFHwE4BmCmBMB4CvC4EjC4BI2EuC-BsBSaKcI-Cc0C2B4CaaMiBoCM-BpCIXQtIuBKgBRaOyCHsCUFiBeWMSDGgCHS0BXwBmF8CYLCdb1CrC3EiBguC00C6CmDYQyCS4BJaNgBdMTG7BhBjCTZdTpCbpCLhCcvBgCCe","oJg4BsB3C-DZmDZkBX2BtC2BzCyCf-CPqDUkCzBNZPxG9EhBcpBd9CCzB3BhBFrBrBP9BjCtBFPxBD3CiDhCkBNyB3CuFXRlDZ_CEsC6HoC6DKmBDqBV8BTgBZSpEUbKVYNoBNqFLapBmBvBcauDwC8D0CsHiB2BoBgB0BJ6BS4BfsCpCiD3B0EzBkCAmBO2EyDiBSeI0BNkBpBePwBjCwCbsEXgEG2BMuDqBwCHYyBmBA8E1BgDgBwDW0GuEqE2EkCyB2EqC4BGBfMjBabULsCNSRcjDyC7EsC_CwCXLdBbMhDMfmBrBUD0CuBqEyBqBAgDduCeJ5B-CvBqCAS6BWVBzBzBtHjB1CrG_DJlCnBZPjBChB5BlBUnE0CvEJhDY5BvCfrBBvBTpBb5B7BnDhFTPTIrB8CnByB3CwBxFyBzB8BTM3CB5BdjGnGjBTrCJxBR9EJ3D7BpBfnBpBhBzBZ_BlBF1CU","iIy7CsuBrBGxC-DdSxCCnDrB7FpDvBlBfvBHvB-B_JQnBmC7CYRqCJsDjC6ENOTSrG0BrEfxBrCvBjFtEjI5FF6BS4CdqCQoDmCkDA4B9C0EnCmCvIxE5BEnElBBuCZ2B7CqB5BGhEsC_GuClCiB5B6BhBSpCK9BNdddnBlB7CnC9ChBrCdZIrBnDBpDTjBMxEkGTqBJ4ELiBfsB1BSbgCjBmBjCIXcrC-EE6CSoBmDmEPwC6BYuD2CgCoCqBsCmEoNI2DViBhBY6BgD8BqFaoDCoBb4CdoBrDoCRWOgEBqBpC4DKwBsB8B8MkJ0EoCuEkBiCiBkBGoBJgBXYjBe_F2B3CwBvBsE3CgBJsCKgEJoDvBQdO1CX_EC7B6BpGsFhGU1DwB3BgEtCyBrGyExG0GR6DfiE-EJ1BuC7BUfGzCbtGdlEpC_C","-F23DmoBtG_JnD0BVwBZC3BXvE5EvCRXblCIrHlI3KvLpD_BpF1B5BtBtB5BdMCkGzG0CxB8B3C0HFiIP-CK4BrDjBpCA1FoBvLGlJkCxBY7FgF3CM7CrBrBFfQpCwDbsH_B2DJsBK8FR-CpBwCB8ByBIeyCqBkCyB4B2BsB6EuCsGQgCagDQuBa4HmIqCmBwDIcRkCpCmH7ByD7B0B_B8B1DYHcUgE0GqCuC2BmB8Ba4BGoDoBsDjHmCrD6D5DyFjDa9BoIsCmDjCOtBA3BsBPgDDsF1BSPO1BBpBxBpEC5BmBhByBX6EnB2CnByDlDsBDgBzCXrC","yIw0C2ZtC_FjB9BxG_JnDpEzBuBHa8BeZQ1CrBORVnCkBXGZHZINDDhCqDhCgChEmCjDiEJU2BLLclBWLYaoDdhBFvFtBgBxJgCpDVxBKpBcpBkCA6BrBmBX8BZSrBLKcrBsBGsBfcGkBZmDPA5BtC1BAdrBzBsBhCJEnCzBZPtBTR9EUxDwB1B0BdBKUFoBMkCDiCpBaC8ClB6BxBCGiEsB0DIiDPWjDIjCkCPqBTyDQkFAiFSYKiD4HuFsGgG2C_BwBqCoBZmBkBoC0DsBkB4CVhCpECvBiDLmE5BoE5GeYkBiD0CE4BoBqBKoCToF1F6BR8D2BoHoBwDtBoBD0CakDF4D6BqDW-E8B4E6C4BQ6HGiBNuEjEwElC8BrB8CNgCzCqBnDOrGwDchE9I1BvCpDzDtDhD1BVtE8BlBBzCf3E_CrEjEzC9BnBjBV_BnBFYqe0ZFfSPEYH2BQA2BlElBR1BQvBmBRyB8BgB","4GwnDuDvBNnEHpEdhCP5CpBPuBHmC_BD1BWZvC_FiDLgBOgEc8BQgDd6D5B-DXWvBQdJ9DzCzBPvDGBuBhC2E_C2CzD0GnBC4ByFuByCqDgEwBUiBPK1BmBfkCYgCGgB0CAoBWqBhBYFyBXiBhBYjBKUmCcoB2CgCqBQmBAkCPuCpBuDrFmD9CgChBuHkDeZ0C7FYVX5HiBT2BD4CIgBRwCnCJDctBHhC1BnChCpBmBnBDnBKbyCrCgCW4B8BavByBTkEiFgBHuDkBXiBA0BZeA0BHOUSgCSGvBc5BiBJiBlBBdbrCpDxFtCvDVJtFoCjBGlBJdRbdPlBX_CLrDtBtET1CkBmDivCjBXtBNTUI6GuDJMgBZadHrB4EKoBiBSoCJMPoD_B8B3BtB5BrCvC","mTsJyf8B4CYGMoBYY0BoB0C2C8CgC0BWYC6CjBgBQkCgC-BsCgByBqC2FgD6BoBsBwBKakCYgBmD6G4BsCwBgBaCsBSmCuB4BWsBTcjBcqBwCEyCYaHOgBqBIsBZOrBa3GQZaNkCEgBJUVQzBT7EIjCqBjBmEFWLKXS3BArD9BtL0B_BiJoEmCwBmDwDWuB2CGmBM2C0B4FiEUcOyB2DQkDBgBLsC7CIlBBnBZ7ElCrFgB5CqC3Bc7BqBzBsClCoCnBJjB9B3C1D3DdtBAXqBtCMjD2BlDBXjB5CTjDVzBhEiCpC2C9DuBjFc1BkBZaPiBWPEEDUVQHBEV5C4Df6BSRQBKUJMpCmBiBxBvB8B7BkB-BNBWGKlBAGUlCMRLyBb3Ce_DS5EqCrJyC_GgD1FwBzG-C5C6BfGtCFvBX3EnFrD5BTVfrCdBTeqBwBGWDkBdmCQIYbiBPIUNcBScJcjBHZaPcQY2BUHKYCmBLgBGSZHKTfAVaM_B3BJBiBc6BFoB3CsBOWuCIwBLqBhBeM-CJUKmB4BqBUMFLDAJuBRGEUPCPHJlBJSXeCINGKJaMO4CKUKMYRSWUDJgBvBLuCGiBdKHJZ6CY8BoBKAURQJoBvBxC9ChB5BtBJZbTDKKIJKOKBKXQnBDJFsBjBBVLLLBPWVI5DVPVZF5BxBHCdrBjBPHRKP6BvBObBLrBRHpBfRpBzBWLevC3CjCAHOFBN3CuBjDSWuBhBJjBrCbASbPFxBOWRTTZ1B3CtBbEYHALrBDDpBVlBBVQXzBpBFhBKJTF_BeTUXuBPKdBXtBNQRJJMVfRmBIfUNAJJBbMGSrBYXGPNAKZBAKQIhCkBHeJK-B4C6DsGWoBsH6TkJmBJFSGOgBOLKAK9BSTkBsBDUOAkBWMjBQlBPTKb0BwBoBAIVBFKGKsBHFSIKuBcmBHFHWTRsBaUwBOOFDtBrBEEIJKEjBmBLSjB6BrBuCHWSSRiBAAK7BkBiBPqBBTadMAKWEcNBYPEaIGzBelBTHhB5BlCdPhBJtBIT2BnBUfDjBXbhBFnDQfLVZHrBGTsBdAHrBLrDcRQFa2BJHgBVgBFaCQQGuCjCWsBUGMamBAaRAIPKQuBRmBEK7BHNVEVd1BLUWKFObKMXPJWvBbQZeGWJUFbVT9COOCEegCmB2NqBBcaWZgBIGHLBDPQLGMGTGBkBEWR2BS0CKUDURJPVFRKdPzFFhBNPbGHPI_ByDlB6BCEWIDV","uC2hCwhDzBxFvJ5CnEtC7CDbYJsBTWoD-GXapEQTY9BqGjBI5BlBhD2BTedMYsCoBqBkDwEiC-B6BWmEjB8BEsEqBmDoBmBcUgBWQVkBoCHqE9CgFQqFnBH3CQjBrB9D_IhKyB62C0EvF2ETgBhBmEjBQLkCmBoCYYgCoBuDEuBKoBH2BtBuBlEcToBiCsE-BmCxBFZ5CxE5C7G9BzCtB7CjCeT8BsBgF46CjDOfjCbfcqCkBsBqBgBgH0DgC2CuBU6DkDwBU4BApBhEO7DgBnCmDTYPEhCTjCDGjOAoBy0D4ZL8C3BH5BXD4BjBmCDsCUkC0B6B4BiBoB6BaXoBpD4BE8BckBxC2BhCzDnCSxEzDnC","qD2hC0-B2E7H0LvKwCjE5FpI9B3DJ1CmDrDgGvC2BpC1DhMjG1CtLtCnHOvCiBtBiCH-C-BsJrCqShEkOhGgEWkE9D7B_JAvLvC9HgB9DoIpG0GjB2GYoHwByEsH0OwCG4C4DqP4HuH0GoD0FkENwExEoDtB-GG8FiC2BFavBOpJc1C4D3DsDV0M8D5D_F7Q1Q9G_O0DvD","uQsiC-1C4BlBOhBctBAjBGnBJ_BmBlDHtCWLE3BOvBMbYhBGTAjBHhBjCpCtBzCTPPTdJ1BnBdNZDfG9BH_BBlBTxBtBPRFlBgB1CgBVcfkBB-DuBmCyBa2BDaLWoBGoCbKCkBU-BSoCJMDQPkB1BKlBBjBLRPBPGFISMCUGIDGFCAHJRCFRNUxBHnCXNTTPEBRhBjBPdtCVPJZXFTbVfL7CjClBRNLfNXPdFvBVpBlBFNATLTnBNLJFRXBNTjBPTDbETvBpBiBEdaJMJCnBGjBBbhBjBJGLRLFVAPJFIDFTCEpBNjBFnBZxBRNVJvC_BhCzCNDvDwBTEZHLRjBTxBPlBEfH1CgB7BCdLbIVDhBPxCLRFrC5BLRHdXHlBXnCXRBTEJKnBZtBWZSbDFEHOYoBFGKSJiBRYQGKYUUEKAKJOICamBkBoDUScuBOKKADSYGUWiBYQYWSiDsDcKciBSDSKGOiBiBoCiDYWUMUEiDB8BiBSkBuBoBsCkEgBIQMUqCsB6BIIgBG6BYUgDImCB4BqBgCGESDMKGBSIsBLMO0CqBsBiBMYeAIEEMsBIsBa8B0CQOKEEBELHDAHIFQOKQEUOECahBuBJRLEKYUKKmBaiBBWmB6CcgDEqBMISUB-BEOMDIEGKBqBGDGGEwBJgBSGGGDSCOECwBB2FisD4T1C7BvBtB3CjBxBjBJLLjBBdM3BOdgBpBELJRXHvBBpDbzBCvCLPG5CwCrFiCGeLeNQFCSwBMOIUEGOFOICIJIcACGKEBMCOUEBKKCAENCDGEmBeBPUHFJOAUSIGDRiCHILsBMKEUIEAUKaKFKCsBgBEGCgBMAQHMBEKPAPOnBAHEBQgBD-BcoBMsEA6DXwCASD4BvBiCdqBnBoBVUVOZGxBHdHLBVoDsjByiCHEASFOVSTKjBCLJPBTKCKGFWMUUMWaOGQYegB4BIUEkBoBAGGBIqBaUSW2BAUQYFMMOKFUIEHWMadQ9CBtBSlBXjBZFVjBtBTlBtBFTfhBFPPPDJVBLRLEyBysC2_CXJzBBfJkDyC8B4CyC-CM6BOaSIBMTAGQHWgBcAKSrBM1CJhBXxBPDCTHZVjBZb8DwLyuBFIZAHECMIOKADKOIBISODOCGiBAKSQEUEEFKGSAWM0C-BWIKOMGHGUMIFMGIPCrBJPASBCHBLb9BbHFHXPNFAIQNHNEAJOTBFdPdHJFJRRHDHRGAREBKICPVFZCVKBMc08Cq6DGVFVhBpBfXbHnBBMMOoCZ8BiB-BGPSP8BjBgB-iB46BAOKNAXLhBRPEFDDPATKHAJLfKyBSiBkBOWemF4BAPOKAPTbHANSFCRXPBIUKGKYOKSEc0B2DGLjBfLBJIAEECUAFIEIFEIEAOQNQyf-5BPMQiBGCGDBHOJHXIoyCytDBBCNJM","4NgJy2BlCTlBVLBvCepBFPCNmBBQNYiBQ6BsBiBKSYWSyB8CqCyCKmBAoBFUbmBNgBN2BF6BXQK2CrBuDOmCHuBAoBdyBPmBfYQUoBGwFmCoBgBoBoBewBWYoDoCeE2CP8CGgBHeN2DB8BLoCAiBIcSegBoBekCiCjBkBbUNUBURAfV_BID6CfqBjBWlC6BjBkCEwBF4BQyBiB2BUScQeK0BCeIGMkBMgBqBgBaaIcJiCjCUhBoD1CiBhBWd0BJaZiBPqBbmCLiD1BUPahB6BzB4CvBSVGNK1BMlBX3CaTgBPYAuBjDQ9BcnBcVgBPwBPUCmCULhCPbVRXJLCJQJjBXfhCpBdLNCdSdGLKTiBvBMlBgB3BetBIbOlBBZMRURIRFhBhBbHoBGccOCYbwBNuCpBUDiBX8BbKPDXlC1CTRVJzBB7BJnBIhBDjBRTP3B7BrBjBPVHVC9BFTVPChBDZNNzBbxE3DTFtCIrCbPNJTbtCAtBDLnC_B9BpBFJCVFF3CDXKPQFWCaKYiBsBU8BOWBgBLFJLR9BHNXVtCxBZCdPjC9BbrBlBvDXRJjBRHBNDDXETWBgBKkBFEHHNlBNqBlB6BRUoN6mC8RNnDChBlDvFRtB3B1CvB3BbX1BVdXrBO9C0BpBgBVcTkBtBgGDwCJ0BtByCLECYIOIgBF2BNeXYrBYZcVQnCgB9B2BTE3CAlEa9BBhCGnCPhCfjBEASESOOaKQFSALMFWGGYEiBqB6BkBIMKkBSgBSSesBUIIOaYOwCWaEoBVQZiBBGMCHYMIwBIQQoB2BUQoCSUQiBGOkBaWIsBGFSBKFMIOrBIRQNoBJOFKWmBcQUWjBSNYDeRkBJa8BQQhBiBBYRSBOqBoCkBUHOAOJMDQwBqBasBWGiBHSIcWaegBIWK8C6BgCYWOamBWkCgBmBShBAZIMUEQNahBKFeCgBNOBuBYaGUNDfCVTfFPEFMIMUWwBgBTUANOhBSCUUQEWkBQYAMJSACfILX_CCFLVDZJNFZNXJENRBrBHRdtBNhBZdDLIVNXDVTPnBxBDJGXNdZVANJDRIPLZD9B_BZfRlBBVKhEN3CCVa3BREIPnBvBXzBBTMXIAKnCIPMICLTxBBZQXQLDTQVKXZhD-B02BquCFIXGJIJKAM6BsBWGiCNwBIsBDYESKqBqBOFGHIdTlB7BrBpBTjBXXDdMfHGZfjBPHTELOCWQyBqB2lBkhCUMkBEcHsBnBCvBSTELBTvBjCRJRGhBgBLCbJTELMFQF4BOUU6ByCs0CutCeBIFYFcNKAOMJKASTEDKQIUCBIRAAESMASsBQSBKnBSFGJHfKRFjBdPFJCbBLFBDCCGhBQRAnBLFMZANatBUIqBmB-0B4uCUPOBCFL3BQ_BAXhD3CVFREDQCWHWIUOUCKF4BSiB4B2BiB4zB0mC4B8BYQQDFtBDjCNNtBLVJjDNzBXXGDQOUkBoBWKwCMoBm-B6uCoCsBWEWNELZXZnBVXvCtBtBPZDTIPgBhBoBCGMCiBNqBASUsBO-Bi-C2gDLEFYZBPhBPPHFNIFFDHSFBD7BtBDOLJFQF6BnBkBASgBGQYMBSPMEaPgBDMEWWsBY8BVVLkBs4C0oDOtBeXEJnBzBdTtBmBPHDWFLCfdeNoBqBkBMgCODUpBeUeivCmoCad7CnBNAXKbANKXwBEIKCwBEMEIKaCaT0BmuCgsCCKaiBWAcOYDAJKPBNMIMlBDVPNLAHCIODOddFEDSHIPFLEGcJCLJW0yC4tBHOEYRSCWOSICUDILBZT1BMijB4rBAdFBJEHKLqB","mOgCwFVgCQWU8BJO1B4BNcAQyBqBqEuBgBHAWewBqBgBcKc8BCSbgBNmBQa4BKMUQIoBDuFkB8BASLGhBQNuBBQQIXgBK0BlBOkBiBGSOoBV-DMQGDKOMcDwCI0DakG2CYYuBSwDmB-BEuCaWBSVckB0BPmCKKUuCMIFKQUGKjBQOIDKb8BWYLYOmDQuBDUMDGkCKmCasCfgBM6BtBiDJmBMqBoBaFcYUBwBiBOBIQmBLIaIFmBQUFIaYFMMUEiBHKMePUAmBaCQLS4CSUAMPFNVLXZdNRpCBiBLAHzBQlCDJfbrCXTbKhBoBzBSjBQVEPPNdIZFpBrBvBgBpBBfY3DN_CoBRATTxBFjBfhDfnBdAlBadE5BZddatBdcEKLhBnBCHYHFHRCPXKnBJPHBJYxBVjFQxB5BrBMjCN7B1B1BTXejBMnDJnBnDVXRGVNlBIzBSbUEKPuChBmCnBwBxBStCjBPTRU9CMjDb5CLRPZcnBGhDH3BfJAHaRCzBbnBMZNf0BL6BJSEQTCJJvBNlBVBPlBrB7BnBZfrBbfd5BhBBRIFETkBzBKjBHVJKRJHM9BOZXlCT3BtChBJREAwBnBgC-Bw0C8OpBYDMEQMBBgBsBCwEiBKHVPKTQGFKKWuECUMQFexBQCKJgDKKDJLSVkDfNVvCf5FMjBF3HEhBIiB68DwOGPxBd3CDNEEIRgBcEDWMMIDDNIHSOUDXPQN","4GyvC-CnBGpBOzBJvBBnDmB5DSxD2BpCQTOZejBiBROVG_BETBvDxBnElBpCAzCWzCelBUvEyBPKJOFeBiBHSRcTOlBMxBPxBDfOdYbkBbyCZUZGkCiB8CyCSsBqBIUsB8BBoBgBsBIaqBmBRWQHcwBKmC0BQaH4BgCUAwBgDqD-D4CIOPOEO-BiBwDsDO-BuDFTvCtDxFAZ4BRDNiCaiCkCoH8DgBCmBTrBVsBVZzCqBHItCWJyE6EcOOPSQY-CuCQMuBmBvBkBrEFpCcjGC5EgBlCf1CM7CQRLxBQlBB3BlBtBd1DqBnF8BhDPvBtBf9BGsFkjDy4BChDRA3BSrCbrBjBdBjBoBhBKhBZDtBlBVnBcNuBtC6CZ2CFyEd4BxBQTPDZXERkBCoChCgCb-BhBJX_Bdb_BkCpBIqB2Bab-BQOSQJiCW4DZgEIkCT0BM0BsB2BM-C-BwBDkBbqBGSOC0B7BgCIWjBIVgBH4BSSBeaJgCiB0TgCgE0BsBeW7BqBvBBZnB7CrBP9BxBtBpCAfvBKvGnCbRvBvBAXUpB2CxCOXBRbpCVfjF3B5CTvClB9BNLzBOJgBwI0IpB5FJRfX9BZ3CVgBWesDiB0BRuBUsB6G6EKAFjDrBJRJSiB0nB6BqBOUkBHsBrBGRvCrBnCVnBe","oKsrB-lBmFReAEKSABNSPuBNOJOVsBvBalBGXOTSLFFIlBf1BVFLVJBXQZP_B7CPjCENNfJ5BKVAdUVMxBKb2BnCoBlBwBTkCAcSOBIIOCMOwBHQKYGWTkBHKBQIgBHMGUFEAITYCEHOOUBKCYgBKCLpBM5BKTahBeVUXBdLENJDPHDvDOfDZRLVHVQHAJHFROfCTKfPHLdLzBDNMAPNKPADGCmBJaAiBRMHQPFJKXsBEIPUVLJAFGRFNHHLHEBvBHFPAHKL8BnBWbIHaIsBFOZETMTqBBIGUfSEQiByBNyBHKTDVdPLDOLFBKSgBUIYFEICWJWH4CM0BYqBEcFgBNPdrCbYIQ7BuBPoBLyBTQfqBGoBNSCmBMeHWBYIaQEUO0D2pBmwCgBgCFSSKFHYHUmBQRIEGYcIgBDqBtBaBsBM2ChBICaoBSCbnDvBrCS7BAvBGJYFM1BMPRbAlBNRIxBBxBJXCvCiB9BPrCrBJzBDnCVtCnBPECOzBoChBKPuBwBiDEUERQAPwBIWJgBKcN-ClBqCM-BX8BVSgFwb4zDNTUVJhBLHzBBHJPChCYLkBqBqB4BoBOGUHWQGDekBILUQBULGjCAlBiBXHDJhBIRbODVTEFREVNFnBJEBaNpBrBCBa9BfVDHJbKCIzBiBnBOPHBaPCPgBKGDWKCOUhBeESFQMU4BSQBWSsBFaZ0BOWBgCT-BhBYIULGMMA0BfUBeI0BnBQbWFCHLTR3BNP-Ck-B24DUBgBCKGcAENYjBIVNAlBnB1CXbZ3CB5BlBAUZLZILRRSlBBXIXeJFJSbFLYHDTIRRAgBXcAiCMUUEGaaVoCRqBYSAWLqCDYWoBKQRQBgBmBatB4CqKyzDbP5CbpBOjCiCTEHKQ0BD0BMIJIHJ3BIFJLAFQESgBQQDUYIDANKBEOKHYCOQuBHIKMFIQBlBKFSANcGEsBJILRJLIDVkC9CCbWhBWm3Bk1CHAHcAyDHSQiBEuCKRI5CMxBDxBUkUs0DMHc1BUNLNlBBbQBaKQFaM87B85BGSkCiCIFAVzBrBGmeo5DMYE3B","oHmnBqYnDgBVKhCwBrEOnCiBvB6BV4BhB6BMkCDWHU1CwC5BmB3DYIoBVW_BFZcpBUT0BtCkCJyBLMzBC9BNhB-ELS3BoBGiDGMsBgB8DqDmB2BoD0BaFaVcvCajBeVgBNQAiBCyBSmBLSNatBChBGdKLQLwEvBkBT0CdyCVqCAmEmBuDyBUCgCDUFUNkBhBYdULoCRyD1B4DPoDlBwBAyBKqBNoBFgCOgCHNHTxB4B7FsB3BmCrBMlBjBhFlBVjCBZNhBvBChDLXpCTffP9BUvCRNpBSJRvEP7BV7CaVLbEtBdbIHcT5BbD_B4CB6BZkC9C0BvBuCczCkDlCMpCN5B5BSPYwE27BuLLSrBiBMGciBmDJyClBciBsBAwCYgBuDCgCmCsBMcd8CO-BuBqC-GiCwBmBuBEkC-CyBXwBSkBDWLJvB3CrBFXyBzEiBxBuCjBNLfBnH9BfIpC_B_B3EZ5DMzCpBvBETTJrBlCEhCrBfbDRbZDvBavCEsBwCFqBsBgCXALTfGlBXHXkBjBzBdX9BnBU3BGtC-BCaLIqBcGgBRc1BiBUsBCiByCi8DocCThBnBXEtB1BVJXiBTrB1CLhBZrBYnCAV4CCsBhBcG8BnBgBuBCVgCM0BgBgBbiBAmBSIoBdwBAqBVUPL3BgBJkCmCKgCiCJMtB0CRRVStBDX6BlDHdNRQ8tBuRdeRqBYT-BNenBjBHPC","wCy0CucpBoBpB-CKuBoB4B4BaImBoBUqCXsDlCoDUqB2BkBQqIhEgDF8BiCCsCYgBuBiBcA4DtD4DRGpCkCTY3BTpBrBdzBPhFAvDxB3C2BrBOnBjB3B9D9EtC1FDrBU1BsCrCUlCwB8CiKy8CzDoC3FqCVUOoBA0DccqCbwCAqClCwCemBda9C-BHyBtC0BFiDeiBNUjBItCalBY0BkBiB6BASvBODUSTuDIqBOYgCcmB1CyBjJTR7BKNtFLTzBIlEkCZchCoBZuCXK7BJpBqBvFwBag8BAVEnBsBN0B3C-EpCaFQOc-DciBBqBhBkChGAjCUouC6hCiCoCoCWuBFazBJtBtCzCdF7C2BJY","uKo0BgQuB6EVkCRgDJYhBmBjBa3D8BjD6CtB-BjBcpFgD7DSnCyB_BerBuBjCIVInB2B7B8B1F4ElB8B7CoDVQxBSrBN3BtB3BrChCRXyBBgBU4Ca2BeoBgEkDcoBYgIMciBgBoF0DuCkDW0BASLUvEoEbyB1BkCZ-ChBiCRMQa2QsL2DeyCiBqBgBMY4B2HgBqBYM6BOsCzBQXOzBBVgBnE0CSmCBOPOjCqD7CajC4BZkBlB2CIcdH1B-EduCxB0DrDMZCdL7CqBtCgBpCgCrC4BdmBP-FT4C9BcNsEpBiG1EUfTGcVa3BmBnBWLWAwBI4BlCWlCdxChBbnBJxCsBTNJ3BfkBdKuB7ClC9BXBlBsCNzB0BvDlCxFNzHtBvCKhDf7C1BClDmBvCnBxCHvCrB9CkBZ4BhB9B_BThBjBlBF7B_BTAjB3BTJ9BIYdBVzCdbdmBNLdUPU1BAVhBjBF9Bc6BOI6DZsBfGRrBjB3BX3CKzBP2CbUtBkBhBIVNRjEuBlCBZ6BrBB3Bc4B4jCA3Cc1BcxBoBjBsBLYbsD1B0DWNsDTyBfY9BuCNKHHTIbTTMHODiBkBiBHGV8DJMXNPNrCXBlDhBgB8nC8OKTLXnBb7BNTThCLhBUjBqBVsBAgBaF2BUgBJgBOwChBWq2D69BZ5BrE-BZgCCmBSiB-BLiBM8BtBQXEXSuoD0NoCaPnBQJgCQILlBVPKxCY","8DyLw7DwK5FwJ7CwK5EmK5CybtEwM1C6KqBtD1CjB7B5CvK3FvHnE5O7J7MtCtEf1CPhF3DrR9BnFpD9DpKnH9D1DZtBAqCV2B7D2DF6BgFjEgBACevE2F9EwI1P0KpC2ClBwDAwLVmDtBqD9EmHNiDmK_B8ExCkF1I8C_BqCvDyCKnM-OvDoCvH-C9JkCdsB0F6QC-DxBoEtC-C3E0B5DyDEgCsD6FrB8DiEuFoBgE","yGs9C4hDoBdYnBO5CT5FAnDI1BapBqG_E6CtB-CHsHSoBL8CnDsCzD-BpFc3DHzCjBjBrDxIjC9CxDrDrBPlDA5FdlDd9CxB3ExEpBlEXpBhBfvBPrEHrEkBzLcxBH9GzCzEzC1FtChBXdpBjBnD5CpD1J3HfxB1CEZ8D3ByC1CuC3E0CrBoB9EsK1BiKrC8F9IyKTuBH4CSkDLkDegDyD4E2C0GoBiCuCkDkC2BiBiCqCToDqB6HuEmKmDmHO8FyBSAL7BEhLqBlCtBHbpCtGzDkBhBtE7IsStLoCxDsKzDmE2BoIagEqF_CkBlCuCwBoBkB5BiByCgBRUkBD4F3B4EsB2CLoE3E-D7E0GjBqEOoBuEwBwFqF0BgB","uD4kD6-BgBMW5BVjKtB5BW1E5D7F1F9EoB3DpDLxJ0G9D6JAkPtC4BesG7F0H4Cde2BpD6L2DpBO0B5GgE1GiK8BwBrGgGqGuM-F3Da6DwB3CyB2D2BJ0H1LRhCxDWiBzDsH1EgFmCkH5C-EhGJ1CnE7CtHtG_BMpCoD3CIyCjJvBnF2DzEDnFuCrEMjEmCB0BgCsBjE-BSgC0qBgiDiENlD4C6B-C0CGiD9HqC6DAyGgDvBgBauE_IZ9CzD_B4CvCjCFFnCkKhPkCKQ9C9BpFnBxO5BjC7DWvLqHrIyBhE-GwFgQhFyEnB0I9CmGKiDkGuBe6Sq6CtC3EzCbtB9ElE6BH_CvEwDiCiD_CmBtCoHuFwJiDgBmD0E2FjBApPU80CoL8E-F0GkCsE3DkEjHrBtFlCzBrHsBrF3CzFqFQgnCkegE0D0E9EdxHY3DXsBlD0DnD2FI0lCmgBtC4D4BoBc9EGwvCmRIhBDL","qDA8EKyB2CmD-KyGsDyDqBkC0CsKuC4EsBhGiCoJb4BKQtBoLGWiEcmVzF2DGkGoEuBnBqFoByDvB9BlDpQ7B7CpCsFnD6HgBwD9CqGuFqPZyC5BRvGuC9CjDtElDqGzGkB5BtI4B3GvE7MlCzB1JjB_ImDjD2EcmGjFmIb5BqDrNlEhH1PtD7MyK9E1CxGlJHZ9DsDckyCitD8V8GmFM2BXyDjFkC_L3CTjG2B9JlBtI8BnMwEhE4DkBHwDAmB-xDmgBoE1CwBiC8DAuBrCrC5DsBd1B7BrHRfxExDuBS-H3DsDgCkI3BoGwBnBiGqBpCrFkE7F","6SiwC-H7BjB7BTfA_D3BzCNvBCpBKlBUlCatBFzCbfBhDczBBnBYNExBPjBBtBGtBSNANB_ChCXMbArBLlCFjBRVDnCcPrBCWdHvBbRPRhBjDhB3BIjDqB1BejBDlBLvCH5CbXExC2BvEPjCNVOJaD6BQ4BoB-CY-CAkBNyCCeQWoBkBkCuCWLKCkBRFKTSbEHGeuBgB-BO6FWH4BQ0BFGHBRqBYWJcrBJ8BiBDKEAGLQIGKLKCcgBoBGHNEFWDCFLHAHSRMBUqBJMGiBFQIGNSGEKHMAYIQMdKFBBiBNAHLJDRIJOLCTHfQPSvBYPCZVDKIIBIpDuBfSRUBWdDXUZG1BkBNOHQMsBiBOgBCeXqCISI6BuBIQMGUceMIOqBPSB8BwBMOUoDFkBDIRGFIJaDGM2BPeAKYI7BIPINCEO6BwBcBSWKYqBUyBBmBOqCXUPSZaHOXaCY1BanBIdqBtBgBVMbSVWPsBRIJalCE3BFhCNlBTbRnBDlBajCO9BQXePbhCT_CD3BMZUHERGBEKECuBHULOPsB9BCJDRNfILMeOMQGLoBEOKIIAQNBQXanBkCVMtBMEIPKNQBGICoCfKJ2CpEcXUZ8Bd-B_B6BfkCJeEYDMIMOAQKJEMERINqBpBiBJSLcAULSEIDaMUWFiBHSLDAEMEKLIPIfObDNODWVUHSN6BVcRcMKKBQKD-B_CadQD2BISAuBRmBGGBaIULaQAKJUOHiBrBUHJNN1BwKm7Dsad1BFvCE7BJ7BZtCb5BfrBNLTFVAlBEnBOjBCzBHtBRLAjBGlCclBExBDtBP3BXpBFKUUKOcEuBJYJIXK9BHxBTVbLGvBqCX2BLsBFEzDlBbRdbdFdaAaNQEcENQHUAqBUMUBM3BI_BPRjBXYnBGjBmBVGZCRHLExBfDIMKgBqDgCmCKGKJRHALwBCwCsCGaGIyD-BISFiBNDjBE1BjBVZJDjBOAmBJUHkBJMJsBJSAIGIJIJBFHGPYfCXPHOpBJDHGGJWLZAdMLMJUX0DLgBdUWYkCwDe-CWqBiCyBSWSBCLFnBEhBatBWNkCEuCMsDEoBI2BsBuDmD0BzBgBHkBGKD-CoCsCUkBBiBLYXWlCXjDaXKBOKYLQIIVkBLUAEhCHtBBjCAhBMXWLOCqCgBmCKOAURGNCPTpCAda7BGvBP5BJRSiN-gBDJTCHLdILLrBEdBsEc","8LihByiBnBhBlEhC9CRtBVxBhB7DpDlBPtBDVIvBuBpBSrGQ5BHNNbIlCVkBwCYgB2BsBwBmCQuBAqCHwBVmBpBSGiBeG8BoCiCgD4EsFoB-BMmBeyFN0BCuCJiCzB-CHYAeO2BkB6B8B8DyBsCSKELAKSqBJiELWhBoBvDyBNSFYEac-BwBgCwBuCkB2CeiDsByC6B6CMyBsByBiBCwFiFaKaHkBIWD0F7DE9CctBCViBOWUOG-CC-BJyBhB4BNgCZyBAuBT6FzB6BViCC0BLSLqB3BkBTqCDgDXyCjB6DdqEIiCcyDU-CqB4D4CuCe4BDuCdiDFkEtBkDDWHkBjC2BnBsBtBObc5CsB9BqBdtBhBTVdxBZ9BlBrEvB3D5BrD5B3CZtCJhCJZ9C9CpC1CxBhDzBlGTb3C5B5BtBnChDfpC7B9CjB3DfpCJhCRrB_BzDVTLjBXF9EjCvBjBftBT3B9DxFUbCPPXhBBbNtDnF_ClC9BXlCjBZJjCJTPdEPQxBuC1ByDL6B5BgBLQFWUuESqCD-CkCiEI4DH4CJU9ByBd0CLWTQnEuBTA7CnBhCPXBVGfsBVIJOxBKhBjB","oL44DmMblCRZZN9BJ1BYTDhCdzBdbH1BAtBP3ChCzDhBpDjCjCP3BFrBPnBcpB6Bb0CPapBsBzBmBjB-BTI_CC9DoB9CGpCa1BEnCfxD1C3CnBrDT9BdjEJzDctCgB7CWlCCjBSnB0BRMxBK9BB3BUxFuBrBStBA9BWzBMxBgB7BK3CDNFTRfPBWZqBH6CrFyDVEfFbGAgBpBenBiCgBiFWHwBlBqBK8BiCiBW4BKsByBDSLOdI5BddEJKNsBtBKFkBUeCuBasBmBc4BSGODwBCQMMsBoBqCuBgBQsBIgBQGgBNeZO9BKTUX2CCUKSSQmBIwDF6DdqEBoBMmCmBgDHqBamCcqFiB0ED0ClBkG8BkFN0Ce2DUgCsBeKsCVyBAuBPoBbgCFOHatBwBlBoBlCoC3BgBvBkBb0DfgCDyEbmCfkCJkCpBwCLSL0BgBoCMOIwBfmBrBeAONyDf6BjBe1B4CZgB7BcNUfFfZRSpBFTObJZGZVNHXXfOpBFFhBLLhBsBjCG5CNf0B9Dd5C_B1D","4PqUgEA-BtCyDrBvBhCV_COToFnBuBvB2CfchDULQJ0BGmBoB6DHUZa7BOlByBTMOqBWakCmES0BIqCiB4CiBqEgCwDgB2CasB0BmCgC4BiDoCUgB0BmH0ByDwCmDiCkCkBsBKeIsCa6C-BqD-B-DwBsEmBiFYoCgB6BWa0BqB0BWkCKwCU-D2CqEsBoDwCeOaIiCCgBK-BmBuCmBYGiCbqCMeUWegB2CgBcsCQmBBuG3EnB1BBnBTlBjClBmBjBwBNJ3ElB7CShBLdIblBxDGlCqBhEf7BgCrCEhCsBlD8FaoCOaFoBfcHyEAcHoEnCsDdGXNxCD7CjB3CjBvFWlBqEnDiCNAbXrBvBhBDTrBZNQbNFIK2BbAXsBtBd4CzDLpB5B_CNrBGFecgBXVhBtBjBUjCDP7BvBPrCZtBGjBVtDclEhBb3CVXTAbNZVVZGNJtBxBVQRRJE_BuBDdyB5BYEAjB5CdLIF6BJAnBrBHXMhBTXRCdwBPCJZSjBblCLA7BkBVRJpBjBYdCLJOtBRjB3Db5BvCvBfbJnDFPJAfvCKlB7DnB1BdLlBkBVRtBBAQUKDcNG5BPnBc9BLLKPRtBHtBwBTEXXCxBHFZGCqBNUJAHLFhBTFAUSYNalCdPMCO6BaQapBEdRFQKqBLGfHlBjChBZ1BEnBavCd_BIXPAhCJNXCCeSgBZQjBlBKhCJVXkBZJVgBXKxBPBVzB7BJKdAXG","kGm6Do5CrBfAXmESJvCvP9XnEjE9KnG3L3C1JvE9J1FnFpEnFnFjB9B1ElNlFvLzCxB7CR-CyJA4DpByIRmB4D-EsCoCwBpBM4CgCQ7BsB8D3BeMlC4BgCgEwCgCiBL4DkCiBiBrEnB2IuFgCZQUboB6C4C5BN9C_CvBGXhB7F5CrCbFkBhBE9BnBvBAL9BxEvDxKrE1FZjGUvDtCvBF8B-BX0BWe4EgCsIEiEgC0F-D2EkB6BkBFwCuUgHuBgBA6BeVdpC_BlCmE4C-BtB-BQkC0BgCDZkCwB2BmEmC4E0DiBhBuCqDtBAsB0BkK-CKQBwDoB8BsM-HEsBsEgCiC4CK1BcNas4Bs7BnFtB1C1BhIbuBhB5EiBkCqCsBWchB4ZsHrB3B_E7C7EASua0qBqBaQX3E1EvBSxF7BrFO4C4CqIuDe-D63BtDaPmBkBRMOFcZQ2B8B2BlB2BWIWsBHoCpCDtBdTKmZyVxJDhGffoCqTG","8Iq6DmzBf3CVbdPxCH_DSdBhCLhBLvBhB7B3BRVnBtCRVTNzCnBjBHhET_GTvBK1Ba_BOpCH_CE3BF7BX1BjBpC5CzBdxJ7BlBBrDQdF7DrC_CnDlCnBvChBvEtB1DFpCTRJZnBBxFjB9BlBlBpG3DfJ1CJlDpB7CtBpDpC3BXxEBxBYmBU4CyDyBKeSa2BmBcqB6BmFyEwB4B0B0C6C8CkBwB4BkBU0B4DwCgBuCSWYQiDakBgBmCaeuBMgBDkBaea2BWbeEgCgBiBI4BuBqCHwCK8BYYsBOIYkBUI0BNwB6CSiCkB6BIEkBNQCkCmB8BMiBSaeWkBOsBuB0IiBuBsB2EMsDSQ-B2DM-CA-BwCIyEcqCa-DgCgBAqDzCSFuCBgCRmCG2BHsFCqFgC4D3C2BzBHpCMfFrDXtCLxCQ1DgB1DOZuC5CkBxCwBfKVEdTnC","-Fq6B8UjF4EnEqB5CkC1BE3BPfpBUlCJRNOzCNPWd6G7B2EpB6G5B6Nb8BLyC1C4HtEiIrF4HpGyHvBgB1BIhCNHOJSuBiFPeAgB-B4CpBW1DfvEmC8B2ByCRaTqC8BYwBGqCWegDgB0BoBFC2E4CuDjBoCrDsFcqJlCmDiBcJiCUgB4BuB2BkFmF2CgCgBGWJYzCGnIQ1BmCCtB1FxEfvBE3F1GlCtBhClFV_D5BtGF9BMtBef-CZ4OOuDXNjCsCG2BN6CnBSpBoCAvCvFdtEB5DiBhBmBxCkDTuHJ3C5D7B7BhC5D3D7DzD_F9DzEoBiqBuUgCzBmB7BchCbAANYRAjBhBlCGhBFNrBB_B8DhC6BhB2BZiCH-Ba4BuBWwBNMguBoHqF1FUFErB5C2BzE-EI-K80DEcmC7BdCGoKk1DAFPH","oCsnBquD-HwIuFVE7G2C1FgChCwFhEkHzB6F1DqNHuNtB2KuCzBtFapCsLxNgBnDHhE5EtIlLvMxChE5LxcrBzC5HKja2LnD4ClGsB1EwFrDyBnFwF7B2EvCuK_B6DhGkCzKyJmK6RsIkKa4gB4HpOyCvGkDhB0CiBqCyCAiU_H8DNmBTTjC-HhBiChD1O0DU21B8D0BoCoCU6GxCsJBgJjC3D_B7VerBTvBsBIiF8Y1ETLgDiFpB","4E0vCsmBGhFlBhDtBTpB9BoBjENnBwClBarErChFhDhElC3B9CAnEnFfTzLkBtLK5Ee7B8D1B0BA8FuB8G2DuIsE4F8B4DoD0IiJwU1Cf3HoChDVNiG6B2E-C-BwDqBwGoEgFmFwB4C8B-BmDPjC_DF5CYrCmFrFuCf-FV-CTkDuCkEnFqDzCkE9BmEVqE4BkMmL0C0BqDLlErIIlFkCxFA9BlBxEnClFR3CkD9CvBrE1E1ElDHzF0D1BG9CtCrB1E3FnD1DgBvDmCf-BlD0CxDAwBgZs7CgDnC-CpGWDhBlBkDjGyFtB5BrFlDnDpElBvH4BvBflCqBnDBnBTxBvC3BZ5EsD5CVpD4C8HyNoCFiH4BkC4I","kCitCo-BvFnEvzBwEhU8N0C2H6FmFkF0I8KuFsBiBgDcmOvC-GyG4CsBoJrEmFkCyENsI8IUFoH5MuC3BqKgC6JwIqHsD-DEoBHgChFnC9FhGAxIzRpHvG1IrD5Q1BA_BgG3DkBghCgTvPoCxGoELkJqCuD2DkB6HHuFnGqCA0NiJ6CuHuNsF6QhEyE7EJ5DjCxBxI1DnN3OO-tD-5BjOgGqS0PkHBJjBuCtQTrDKo_CozDpB-D4JSwBJ9BvCGgxCoGtHnG2ByHMk6Dq3BFf3DjKLHCgGiEsF","yCqT4tCmQ-S3O9YiGhFmFmB8InGmDwBgDwEsCmB8FCiEtC6C6B8NpD-HiC-FgGwD8J8FUajL2FmBmOpEgF6BhR3lBjG9PtD7GnIvKrGAzB0D9H0D_EmBxGRmBgG3JkC3MTjdhBvIsC3C2CdmEOuFiFsS8BsL4F4O","2CqN0xB0CsEyLmN8E8I6OqFiLN0D2BgCsCqD-G0EmG2FyDkHkCkGoGkFJiE-B6CoE-L4DTpDqB9B_BlByGhLhCnKuC7NpDrIoChEsFlCM9G1NnD3CtBvK1KrFpIxBS5GjDxElEpDjNzB3BtLxCxWwDjOiEpDoCzDnC3TUsB6CUsGoHRaSuB-BrC4RlFAjBzCZvJYjGmCrCiC","oE-lBmB_LEnFoDtGuB9E0D5B6BvCkFDkG7ES6DuH0D4DkFsHyOpBqBaoF0G2DA6CoC4DkF-CsGhBwFjDuBQ0BvBkFyBuC4BayB-DHqGmB2CwEAgEnDqBvCsEzC2EnBmHkE2B8F0DiDmCFiHxEgEO8F8F8BwFoCzB0CzJ4B7CgF1CgGgEqENmDvCpD1GmBnCbxGmBnC3D5CnCjEtCyFrCvF3CvEhDnD3ChE5CzC7BvFjEMnF1G7F9F7MnLxH5J5DlGzJnC","uFwPgJ5B4DT-CKgElCA_H2EnC0Bd6COuBqBQoD8CqFgEoDsBMeTyBSuB2E0D2B8BY2BsBuFzBiGB2Da8CgByCgBgBqBYgG-B8FmBuH-B6D0BwCIiBb6BT6CFsBEkDkB0CG4CV-D7CuBX4FrBiKjDmIWgCBqCV2IlHyBxCchEcrBoBfoElCsCPkBJYXiBhEalF2B1DBpDzBzD7IoDvDSjCJrDvChCzCrFhDpBN9CYnBAzD5BvCtCXvBzB7F_RpHzBjB5DrD_DtCpBHlDM_LiDnBUhCJBjBjClBnFVxED9BNH6B","kKkqBqBPIEac-BA6BdiCN6CTmCLM7BOpCmBXSNYPmCbuB3E8DnBMhBAvELvF2BhDYZMlCyBtBOvBD1BTXBvBCfKRQrBDEeViECa6B-D2C0ES4BIaN-DGmDuBAYSiBOYWiBkCe6FAmC4B6DewBAePiBYCDgBoBkDQoDCiBL6BCgBoBgDkBkCkB-CAyBlBgELsCV6CEoCJ6BEcoBuCwCyC0BiDwCoB4C8BQSgC0D-CmCiBOSXuFnDyBPU9BgBdKTO9CFdRbYAFLGNlB9BNtBMtBiBhBmCjBWbyD9CFZzB3DnB3DDpBGtBKTQRkD1B4CfwD3CsC1BsCpBWFiG2BqBrBIVQVUjB2BpClCpE5B_BHTwB1GCfFZvBhCtBpEbzBNT_BfFFEhCNjDAnDP1BAXQRBnBP5BJ7CL7BHPnBtBnBfnBrB9BtEDZY3CLrCBhCDbrBrDCRuB9BS5BAlBPpB3BhBRVvBTZB3CSVB1BFjBTpCF","kE-8D6sCC7DhEtGvHpQDjJhE9YnB9CpD7FlDhDxE7B9ClCnGFjG4CpCKnMfjJmBzLK1JwB3J6F1G8C9KyDnJuCiB-EqEyEc6BiC2JoE2FwCkJmIwFHVqBWqBqCciB6BPG6BTeK2BVsCzCyC7DCASaoBL0E6CiH8CgBDnDvCjGavCyBsDgCekBuGoCuBJsB8FiCyF-D6B2CB0EoFF6CmCwDcuGJ-FrC2O7KoPjE4MrCmLtE","0I25Co0DvG9EtE9HlBpBhGhEvF5CzD1GvF1F3CnFH9BSlEJ9EyBjGYpF0C7ICtDvCtGvC3E5CxGFlCa_DBrCjBjH7BhFd7BIlCzBF5FqCzGmB7HkCzH0FjDoBpDE5BNtBjB3CCVyBsB6CCoBVoBHkBaqCAyCSJY4BIwFXyBoBcoBPsD4BzB8BjBOtBVRGlEfHboBvFkBtCEdfhBRnBRnDA9CjBtCXckByBP0BQ8DB4BNAnBlIhBkBjByCcgHLyBqB2IiDuK8EkLMADd9BrFaEiC6FOAIZSPLuDNANpBDuBuC4FaoBMsBiBaELyBpBFeTaQauB_CqCcWdYLuBCAOhCa0BiBFIpDNTKlBwB8BqBgBFVO6B2BkB2CF4CwC-DmCgCUsBuEoFa-BoDgDiFmHgCqCmI-F8FuF6D8BsBuB0I2C4DWqDNH_BiCvBgDf0GlBgBNgBpB","sFutCsBjBOEJlCyBPmDlDER8B_OuIpOnJhOjFlKjCvJqBnFyBzB6BByC2ByFA-KwBmKR8GUa4EgC6BmByBoC4CoF4EuO8E4GW6CFqDlFmWagCkG0G-FuMkB-BuDvDwDpCpC1Bb7CX1HiB_B-BbKpDoB5BoK1G0DsBiCG0GrBHrByDG4BX6BWJW3EwBQqByS4DkBJGjBrBXhFV5DzBtEJUpBkBNsL6BkCkBDiCwBSkFlBShBU_HN_Pb5DBvH1ErFvC5DG7D8B9B6EBNvItCrDvBvEIrC0B3EmDlFA1B5B1JD3E","iDm-CsSxO7DxLpC5L1D1CtB7BhC9B_EjQiJ7NgD3T0HuD0IJqB8B4Ca6DakB4EkBmBqBuEuIsBRUsBpBwBGmBkK4X0E2QwBsI0BmEiDqB5BwBFwB0HgQ6HjCqJ_C2FtCoI7EkIpB8JJ2HfuKa-BHmFpCVrLqBnOX7ClCtG3J1QxGhOH_CuC1OTpD","8E0uD-N9FuCnCIrEVtEnC3DtDnE_E_HrD5H7BlGYvOctHyBrN0BtF6B1LkFzG6DoB4DCmD1BgF_DsFFyB4DqJMqCE2FeuG_ByHKqCoFmMwD6DqD8CwD-DWqBgBmFcgIoB-ECsDsEpB8HhBuI4B0LoE8L2HuM_GQxB0CDMzC6BnBQhBgF3EuBR4DAD5ETRlBHKuBJYRALhD5BtFLlDyC5OQvBYRqBtGkDzHAtD0CzDsC1E4F1I7DmCVJSdgE_ByBzByCrE4ClCwE3I0BlEnIzDQ-9C4rDzBJnBORqBlE-CRG-KlBAhC","oI6ds_CsBJNWbOC2BRqB7BKZoBBcqB8BgEqK0ByCMyBegBO0BWkBmJqDgFFsBVmErE4D7CyE1EkCzBuBRgB9CsC5ByI_EoCAJpEWjD8BhEwHvHI9BNvBZhB_EpEdjBrCpIlCnFG9C0DtHOrEJnBpBrCpDxDlBbCrBtFlE7BxCkBnBlCxBLjCkBHOhBpChBlB7FrKxBrF1BzEzCpE7BxClCjBnBVxBlEbrHY9EiC9EyCzDW3FF5FjBkCuCtBFFIQWdAlB3CPRHACgBiBiCOgCQUCYqD-CciBY0CBmBaKOOrBCfwDOoBEkDiB8BAoCQkBoE8F0B4DOsD-BoGcnCURWeTGBKqB0BoBErBWxBJHePFMYEiFqB0DAqCKMXDV9CMmDMeJUsB6CgB4DaiFUcE-BKiBYaV6BmB8EgBWuF8C","0B29BkC9HqG7RgSpOkLlQ6QrF2CmG-JmF2L-IoK2FmEmM4FyPyDmJrC2I1FqVla6N9G-HwBgEhC6D3IwCpGvB7DzN1F5VnQtN1LnFjC9B_F","y3B-d8ZLLFZXP7ClBDTRRTbPvBLLZLZvBlCkBbYTGbkBNEDBHIFsBbmCVUfOTEXARJ_BTnBTZBRITALJLVVVjBczBmCROZeLGEaNkBBUCUA4BLgBKSWQeFgBUqBAMQI8BDkBEkBDGHBJUHUAiBFUkBmDCaN8BlBcb8BPOFmBZ0BF4BTuBMIWZIBKIM0DYsB2B4BqBcqBQ-BOkBC2BFsBT4J1G4CjCCqBgBcMDUTKbeJCGcKWSOEqBkBmB0CQCJWXKTSGMEiBOUEaOcCwBIgBrB-BJUD2BHWqB-BPgBXYV-BUuDSB8BOcD0BTkBAUMkBFULCEMAkBKiBQMaCaeACHajBwBnDWVOXwCOiCYyBLmBEkBVerBAJOAGaGBGGBGWQUsBaGMIuBR-BEQYAHEFDHEBMGGZWPBKURDDFGBDHABLLJCVSAAGKEBLGHIQJaKE0BVHhBMAFLKNMCGOGNGBBHEJDENNNMANOFOGBEQCAHICMJmBJDDMDANIEOHPOEEKDGGCRGBDGMDILYJDJUCBQIJIAELAMQILCAIUEQHDJODEGCXPCBEBDIHDDCNEKGJKCBHKBNXIGDJQFAH7BCHHHIHLCJDFHAFIHKCKFABHtBBHGIBGEPCNFNTGFFDFDEGJGXABVPBNLDHFBVApBQNKVCOECGDIjBedQGUTUxBGtBLjC9BXlB_BpCblBlBhBRhBIjBShBKCHXGBUPWBKCUeMEgBRADoBAKLCIODLMEAoBrBODEJHLEPHICFDEADKFKZMLODCN2BTGLsCfGFBNOHHDIHCHcZENcJLDCLGFKGCLOJSEIHgBSYBEROLFKEWcQMMGDBSMGMOHOFAAKNOBQNIAMXUIAAGNONAfWEIDEOMDMDFFCBGTELMMGGDOCOccBBFUCMFCCNIJANSLCGGFIOKBKdONDFCAMfGDIKCFGEMDGKIKJDACFmBBKJUBAHPFKDBFOBBFICMOGFJJOEFFYDAHQJHBCHYdQLYHAFECILGCYTQAGLgBBGFJFKBBLIIMDEFCSMNIEEBIZBIUKYFIGOJICWRIdsBxBGXIMQTGGOBDJIHFLGNUOKJSEIRKBELGEKBFFQPKCIFICKDDBQTCLURSjBGHEABEGBDNIZBJGJQHHFGBKISVEGOGGKDACGSMJIEEIACFMCBGGAiBBCGMEEDaAEFKBEEEDCKGBAEIACEIBOnBHNNHNnBcJQLUAaNYCGLIDEJIAMPFDGJFDGAAJOLBDOAQMGPOBGfDDEHDNIpBGDDDGBMGQFBMUCIkBaSEKCJGAMcKGGQGEIhBGBAJEBPLFEAFLHIHEEKFCEFGWDAIRBMGOJMBEFCKICAGGCCFFDINDFCNEBICCLMJJCDNOAALIAAHOdFEEHGEEBFDKZEGQDCIILCCFOJKFUCCIHDIGCUXQLGRICBMKIFECIDKKuBGDDHIJOCCKKEQFBBKHAOGCGMGAENMDOMJIEESBKLYJURMBGGMPLFVDFdPP3BfRCLDJLNFpCHtBP_BaXXNFdBNFVXNzBTTbLPdGbHhBCJMRDtBKZkBdKZKFWBIHIdsBpBKdahBSxBOJCJDhBU9BFTOtBHdCPOxBDnBHALJPFJEFMLgCJUNErBBpBMhCJBiCHUNKlCMRGxBiBLaLOZSLeNQVoBGCOuCAYIsBKQWFIeMUCqBRqClDOlBb3BCXIxBGdcjBExBDlBhBXDRTFAlBIXKjC-BdQNAGlBQ5BBLLFHPJECHVRGJAJLLBFINLdBRFEJFATJTEHHNCPNPJBBLFMJBKjBGDBbiBPCNBRIPSRCLORBDKVDLKZSLETOPAFPEFHAjBEHNBTGtBBFFHCJQZUlBaJM_BqB_BwChBSZIRWZQfoBnBOHIC6BFKbYDMKgCBUPGvB0B1BGJEdkCVWfSLQFORR3BBLFAjBHbbjBRNZHPLdFJKlBKpBHjBARUZMjDaFGAeDG7BkBZqBZIhBHbMjBapBLZXTMhBeBGbfVJlBLQ06Bw8BJOFHFABOGKMJKNQmnCy6BOCBLEFNBLICKOLO60D-gBPHGELAEKDASE","ilDutBoTLZPJ_BVFNZbNfZNTfvBaRSNERaPGDgBPwBPOVKdG1CdRAZGfhBZUfyBlBkBESJmBE0BHWIMQIUDWMeBIKIqBCwBBEFAFOHyBckCD2BFMVOPqBLKBcRkBBmBJYBIIGhCuDfsBdUfQzBKPBdP3B7B3BlDRThD3B1BjB5DrD3DtBnBkBLiBAGOEoBCqBkBMCWYKCSBGEKSDqCKcoBLuBOacAMUKPyBNcJKFYK6BKYIGAUOGQFYoB4BkBOaBSGKgCiBNiBEkBDMgBQC6BX0BUEIYMSOMCMnBwChBSxB6BYGciBQLecMUIGiBDUEQKKACmBQQEKRgBAKKSQKIMAGYSQU-BfkBFoC9BSDIHALYhBGhBBjBSBSNcJuBIwBHoCe2ByBeMDURafSMeMMGUOQNYAKQmBSaTsBCWSaYUWqBOIKUQKQgBSU8BYRQBWTOHUTeCeEFKAAMEBKKaLECFGECIAELGCGFGGUHcCaLmBIuBVCIKIaMHcVwBIWDOXYvBYHSHELDVgBTCpBTvBHZIJkBHC9BXRZHDNiBTOAsBdQDmBjBmBRkBJEBFFBlBMjBCBITSFSMaAMVQhB2BTCzBJZNHBdUDICQbMKK0BYMIAKIFBGOFHACDFDKCABOBEHEIDKIDIXGIEDBEIAHGEABGDBAEKABDEDBGGBBFEACFDCCFDGDDEBDBEFFJEJBKEACFIDBGEBGEJKGCBGEACJCECBDIECDAEEGDBGEAAGFAEGQDFBCDFFEDAGEDFJICAECBBGIBHCBIKKQDBGKAAMLIMGCDIECJCIIFOEGFBGIDGLLJGADDKHECFKEEEBBKIFBOOEBHCDEQEFMCBSREBDASBGFBDGEMFOGQBDEEAFEACWIDLGBEIECICFBKIECGCHCGCBGGDKJJDCIMBKOFMGOBEEQFQVFLNJFACFDEGVCMECCDDNZABTIHCEYRAHHLGCBNEBDCEGEBAMGDDEECACHBCOGDMAADGEBJEJOHAENGAGEDDMQRMEQFIFJEEFDDGBIGEBDEQBHBEBOEFISJDBIAAHEMQBBFGGKLKCFDEDBFJHQGEDAGEEDCEAQLLFANIOKHBMUFBMMGKBGJFVGLBOOALICGQKGAGHWPKQOLAXECELEBAQEKMDAHGHMAbnBALOcWcQTCHFAAHGRZZGEIDRPHCHDgBBCLJJMEYLMECCPBRIAKEDAKELBQCLEDFUCBAGADGIBIOCIUIKDAEIIJKEEBVOCEYCIKCDGGCFEICDFJIBEIGNFDAGDHFIDBDEDFKAKHFADFFCIFQDOWMHHHFCKLJACHGCADQHOBHKAQOAEIIPLLKCGIEBGLOCBFKBGHCGJIQEGDAEJEEGaCCHFCBFKLFCLBCFJBSECGULFIQIAIgBPDHKEDKGBSPHBUGOBIJDLILHADDOAEKIJFFOKCDFLVAFLQIOCMNATGHEGODCMQJCHCMEDATSAIFAFJFADSGEWMdCJFDIEEDAGEAHKCEKNIBEPDDGDEIKNIAFJHCCLPENJOCJDGBQGGJJDEDECAFIEGNISIFOBCLAISKBEIBEFBLGCINHFFGHPMCDFCDEIAFEEBIKFSCEDHBAFIEEDDDCHFGLHKFEJFCFJSDFGMCDKEDAGECBDGCCBFFCDGEOABHIAHLHKANDGHNOHIPKCDIMCAKIFDOIBBJGBAQKBFACLHDEBDBCHLCDPQAEJHNEEMVVDBGFENEJDFNLHOGIGQECEEAYfBHQBADKAIFNBAFJOHADNJBKFSKCFFJCFNDHGHJIAAFFBAFGFOMFNKKCLIDFEAEGAFOEDGIGRSBLUNIAKKFCFUFDFGDFDEFNFCHWBCFLBODFDIDDHQCCDDBGAHDBHDEFFHGAJEEAFKBBKGAEAGIAFGGEDEPFBGHKCENJJKLFNKGQVDJbHDLEKsBEENMRAHHCDDMAEJMCHEGIBEECIKKPBFQBGIILJNCDJAIDJRLFREGFRLBDaSSAMFGLHHNDEDGCCDKGEDHFEDFDLGAFKAAHZCGDDBKDCLGAADGOAPESIBGXAEGCDCBSSDCHEALFEDBLECCFHJGJFFNIDGKCBGDCBHFAPKJKCLFKBNIDEEEFOBSZWTPCTJDCjBpBTFLEbWPFLMOEEETFMPNRTCFQNDNMMNOCGNGBYAMMEBKJDBGDALIHMDIJmBVuBJBNblBtBbVVtBNBFEEIAJTdDBEXMZDbXCHJFJGILHHaGGMCBAMKOQKQBYRQAUGUaOCUN8BYMDAFNZ5BfhBdpB5BRhBrBhEJHpBFjBTNTHZAXCJODGbOJKbIDCEKJCGEBEJDFKCKXKFBIMLADFEFBBJHFANMAIGCNGKFSGCkBNFXIBDFGJIAEKEJEBCLDCHHJIBJMDSIAFGCIHYHBBIDAJGEKFLKOEALKBGHQFBHMCAKGHECCJAKMEHCAGSCIFDHKBCGCDANNCEFALCGQLJPGCDFMDAFpBCFFFGFRJGDMFDdAFEKCHCNFJLEDDDDBAIRCDPLALNTBjBUPCICAKXWTKEQLMhBGfFvBnBzClDbVLVEZKXICFRSLOBMGKQICUPcBIHCGIDHKEBadIDAXFECDDAIDGRIHKDAJ8CtBCNKFFDYbCJUFHBELGEMRMCGFWMQBEJIJDIEOcSEBAMQMRaAMJGAIPOGEnBaAIKKBGFBBENEHIWCKSqBFPEJOHCECDGKIAGVKHBDCAIVEDGIADSIGGLYBIFOBAFLDGDBDKBCDMMEFHFKCDDQBAFKFFBCFQTaPADCCGHEAQNMAEHUBGDHDGBBHIEIFEMGJICGRAEMISDEEWLIHETejBCPGIKLOABFEFDHEJOKIFMAOTKADDKLYDBBKLCJOLKXKDDJGRBFONFDMEMNMGCMOIFGCCGDMGWBKGkBJCIQCIbPNJZcPQBQHSACHWTDLMPBBKBKIEJMACfDHEdGFIEKDAIOAGaWSAHEAIUQSGXGJLHDEHJQHDIQBAELAICULCIKGDHEVGACHIFHABHKBAHGAGXDAEDGADBGREEKBCEGFLeGDDGGCWZELGCBIIEDEBMIeGNKCCGICOJKSEACJIBKIFGCCOAGJQFMNOEGLVFFTLJlBVVBPJxBFfJrBSRPlBHPPLjBNLTHJTCTFVITDfGPYVGPGFQAGFETcbEVSVKhBKFDdMpBDNIdFfIfDbZJJKL4BHEdBdKrBFAsBFOHG7BOfWHSXWRgBLaQ2BGuBIKQDOiBCcHyBlCKbRjBCxBMTSZEhBBZVRBPNpBOrBqBdMM_BBJJBDJHCCFPLENJLEHJhBDEHDJzBJJHBAHDIHBKZBRWLAVapBERBHGRMHCNIJAFJEDFAdXEjBD7B0BpBenB4BnBSdaTcfQCmBVYBKI2BLGdkBrBIRuBjBcLWLLlBAJDHpBTXpBVVBDGZIdDZCJORIjCUFenBaRcPGXDRIZUdFRPjBiBTTPFZH2EqgBk8DcD2BYYFWOEFIBDLBMFDKJKfDIBFDADDOCMVAFQNCHBFIAFCGGOLIAFFFnBRBHJDJNKGOBGDJXLEUHRJENFJKKBDENCBGFLHAFIBHBEJAAHXGEGFEIENCBFPHHELKAKOHECDEEGLBHIRGHMfOHMaWYeQuuCgpCSFAHjBLfTNDJIQSWgkB2zDDCCGWBKIARLEDFLCEAFAc8nC2hDGCLEGABGIEAFKBFHIDLHCFLKEAI0sC42CEMOFBPOsyBuvDGRHGJCHGCGMFQ6tB8xDBPIHJAHIGCDIEGK-mC-lCMIDMOGLbOiiCoqBBDFAEQIHGHBDO8qCsoBKBBLHAHGCIKHI8wBktDNPJAUSI2qBwxDTADKYFKykBkzDOKKJHEAFIixB4tDJNJASSMqpDkWJDECHAAIMCKozBwvDAFEGBJPAIo_BkpDDKGCGHKkmC6_COEEBTJDDI8sByxDFIQFAHIkuCmpCLDDAWOIsvC4yCCJHBCMIqmCmiDEBCRHMIkwBowDAJDBHIIqnCgjDJDDCKII0vB-vDEAGJLEG2uCupCJDGK","u9C8kB4jBHsBWgCFwBFMTOPkBJKDYRgBBkBLWBIIEzCgElBexBSTCVBZRxB3BtB9CPT3C1BtBjBpDlDrDvBlBgBLkBMGkBCkBiBMCSYKCQBKKEUF8BIYmBHmBOYaAMSIRwBbyBIiCOUASMIQFSmB0BiBKYAQEK4BiBLeCkBFIhBIlBmBdSASMMAIJGLDJIRHhCYDwBNcWMGmBRqBCMMKoBQYDEQAMLMFWPWKiBFqBGmBLUZS_BInB2BpBaVPfNTEtB8BTLRRNFLNHBPGDWPELIGMFWEGTMF0BIUGoBNYAOJSJgBRaXQDmBHQRETQToBROFgBIIqBEeKCQMQESUKagBKUAOQciBWOYYQKDGNMHWFeGqBHGEOeaYkBLUKMPEIsBUcUQN4BDSaGFkBDQHSBULUDcTGdIFgBUYacIMKSIwBIOQpB8BKgBUYsCkBeUAKQDFACDDDUAEHEIDIIDITEGEBBEIAFEAGDBAEIAADEBBEEBADGDFACFBGDHEFFJEHBIKHCGEBEEHKECBEEABDIBDGECDAEEEDBGEAAGDBEGMBDBCDFFIADJICBGGAFCBGIKQBDEKCAKLGMGADIEEHAGIDMEGDAEGDGJLJGABDKDDICEEBAKIFDMMGBHEDEQCFMCDQNCBBBQLKEKFMGQBFEGAFCACUIBLEAEGCCICDBIKKCHIKDKHJDCGKBKOFKISAODQTFJRJCFDCGRAKEECFDLVBBPIHCEUPCFHLGABLEBAIEBAMGDFEEEFBAMGDMABBICBHCJOFNIAGEDBMOPKCODKDJCGJKEDEOBFBEBMEDIQJFBICAHGKMAAFEGKJICDDEDBFHHOGCBEIDCEAQJLFALIMIFBKUDBKKGKBEHDVGJBOMAJGCIMIIAEHULGKICIHCVEACJEAAOEIKBAHGFMAZlBCJKYUaQPCFFBAHGPXXGEGDNNHAHBeBEJJJKEWJMECCPDRICKEDBKGLBOCJCDFSIIBIMAGUIIBCCGIHIEGDVOCEWCGKEDEGCFEICDFHIDEIELDDBEBFFIDDBGFFUFJFDCIHOBMUMFNFKJJBEFECADOHOAHIAOOCCGINJJIAEIKLMCADIBIHAGJIUACEJCEGWECHDCBFKLFEJBCFJDQECGSJDIMGCKeNDHIEBIEBQLHDUIMBIHDLKLJCBDMAEIIJFDMIEBFJTBFJQIMAKLCREFEGODAMQJCHAMEDARSCGHCDJFADSGCUMZCJFBGCGDBIEBFICGKNGAEPBDEBEGQLDJHCCJNENJMCHDGBOGGHHDGBAFIEGNGSIFMAELAIQIDGIDEDBLGCILFDHEFNKCDFEDCGADEEBIKFQCEBHBAFICEBDDCHDGLHKDEJHCDHSDHGMADKEDAGECGDDJSGBHIAHLHKALBEHLOHINICBIKCAIGDBMGAAJEBAQIBDBCJFDALJCDNOAEHFNEEKTTDBGFCLEHDFNLFOEGGQGCCCAYbBFOBCDIAIFLBBDHMHADNHBKFOKEDFJCFLDHGFJGAADFHGFOMFNIKELGBFEGEFMEDGIEPSBJSNGBKKDCHUDDDEDDDCFJDAHUBCFJBMBDDGDDHQECFDAGAHDAHDEFFHGCJCEAFKABIGACCGGAFEGGBEPFBGHIEGLJLIJDLKEOTBHbHBJEIoBGQdAFHABBKAEJKCFEEIBCECIKINAFOBGIGJHLCDJBIBHRJDPCEFPJBDWQSAMDEJFHLDCDGCCDKGEDHDEDFDJEAFICAHVCGDFBKDCLGBGOAPCQIAGXAGGADCBSQDGHJDCPECAFFHGHFFLGFGMADGDEBHFBVUCLFIBLIDCEEDODSVaRTCRJDCfnBTFJCZUPFJMMEEERHKLLRRAFQLDLKKLOCENGBWCKMEBKHCPIH2BfsBHBLXjBpBZTVpBNBFEEIAHRdFAGXIXDXVCHJDHEILHFYGGMCBAKIOOIOAWPQASGSaOAQJ4BWKBAFJXzBdfdjB1BPfjB3DHHnBFfTNTDtBCHODGZMHKXIFCGIJCGGBANICKVIDAGMJBFDGFBBJHFCLMAGECJGIHQGEiBNDVGADHGHIAEKIJCLDCHHJIAJKDSIADECIHYFBBGDAHGCKDLIOEAJeNBHMCBKKFCHAIKGFAAGQCIFDFKBAECBANLCEFAJCGOLHNGCDFKDCDlBAFDFEFPHEDMDDdBDEICHCLFHLEDDBTGDPJALNRAhBQNCICAIpBeCOLMfCbFpBlBpC_CXTLVEVMVIAFNQLOBKGIOKESNaAGHCEIBHIEAYbIBAXDEBDIBMXKDAH4CnBCNIDDDWZCHSFFBCJICKNMCGFUMOAELIFDGCMaSEBBMQMRYAKJEAINMEEjBYBGIIAIHDVQUCKQmBDNEJMHAIWRKJDDKTCBGGADQGGGJsBHBFJDGBADIBCDKKEDHFKCDDQBADKFFBCDQTyBhBKAEHUAEDFDGBBHGGKFCMIJGCGRBGOGOBECUHIHGRcfENEIKLOCBTEHMIIFKCORKADDKJWDBAMTMLMVIBBJEVOLFDKEMNKIEKKIFGEAGBKGUBKGgBHCIOCKZNNJXcNOAQHQCCHURBLKPIAKIEJKAEdDHGZEFIEKDAIMCGWSSAFGBGSOSMdJHDEHJOFBGOBAELAICSJMMAZIAINFCBJIAAHGAIVDCEFGCDBGPMCCEGFNcGDBEECWVEJGABIGEDOGcGLIAIKQJGSGAAJIBKIHEEEMBiBXMCIJIASZgBXafOHERFFEDEGMLENDBBFGCAJGDAPKRAHYTIlBIAEVOTCLWZOfQXUvBElBILBNGtBSjBEBI7BwB7CFjBGbDBDIFFIFDDEADVDAGBAhBHXLHCLKPFCHHDVNVNEbH9CcHMROVIRONehBIAUMQCSFKTOBUDEbN_B8BNcRAXYTCRFlBsBbJHQHmBHKfBbInBHKzBRhBRBhBEHDLGbPBFFDBFHBDJNBbmBnCYdJdIdUfJRThCMPKPYXUGgBHDRCDbCDTClBDFKvBkBnBanByBlBQtBwBfMCkBVWBIE0BJCbiBpBGRqBhBYLULLhBAHDFnBPVlBVTBFGXGZFXCJMPI_BQFalBYRaFCdBRGXSZHPNjBePRPHVFVCHXpCfBLXbJdXNPdtBYdUPWRGBcRqBNOTIbEtCdnBGXdHBTQfsBjBgBCQJkBCwBHQGOOKUDUMcAGIGmBAuBBEFB2C6sBkzCjBSlBBzBQXDTPtBFHJnBXFPwBlBBDJAfXGJICBFEDJNTXhBTAJWdGfAfQBSNYFqBIsBFiCewBuBaODQPadOIcMMGSMQNWAIOiB8F8pB46DAIFAEJGBIbDIAHDCDFMEMZOJEHDFIADAEIMLIAHpBRBJTNKGMBGDJTJCSFPJCLFJKIBBELADGDJNGAHBEJBAFVGEEDEGENAPLRMAKMFEADEEGJDHIPGHKdMHKAIGIHEEUFKIQBYgBUSCCKiBEEEBGIFAKOHCGEBCDHBGACNKCWFFGKCEJFDGAWPSAGLGAQyxCgtCODAHhBLbTNBHEOSOiyC-xCGQIBWKCLDDTJS4pB0yDJECIUBKIAPLCDFJCc6qCujDECJCEABGIEAFKBFHIBJHADJIEAM62BqvDEPPGFGAEMDIuvC05CEIMDBPQwyBsxDANIFJBHIICFGEGM2qCiqCKGDKMGJZFBI2vB-wDRADKWFIu1BktDLNJASQOuvCgvBCLHAHECGKFDIMknCuwBHDCQIHGHBDKiqBoyDOKIJFEBFI0xBgxDDIQBAJM-rDkfHDCCFABIMCIy1B6tDHPJAOOK0pC4hDCBPHDFEMKyyCozCHGGCIICBG8yCmxCPEQGKy3BuvDAFEEBHNBI2iC-pDDKGCGHImxCmtCLFDAWOIiyCg2CCLHACKIqpC6jDGBAPFKI6xCwyCCFFFBKGwzCizCAPHAIoqC0kDJFBCKIG20B-vDBJJIIo0B2vDEAGJJEGyzC6wCPHAG","y3B-pB2aJXnCfDLXbJdXNPdtBYdSPYRGBcRqBNOTIbEtCdnBGbhBXSfsBjBgBCQJkBCwBHSGMQKSDUMcBGKGmBAsBBGFBFMHuBWgCFwBFMTMPmBJKDYRgBBkBLUBIIG_BkDdmB5BgBvBINDZPxB3BtB9CPT3C1BrBhBjBf9B_BXR9ClBlBgBLkBMGkBCkBiBMCSYKCQBGEISFiCIamBHmBOYaAMSIRuBb0BIgCOWASMGQDSmB0BiBKYAQEK4BiBLeCiBFKYQSDYGYHiBcKEKAQLMAsBoB4BdoBqBSKQPECoBkBqBMcAmBYuBQsBJKyBUKEIBmBOCYOEWYUKmBQQDYRSMabODSRYbQIaJCdJtBIdWXEhBOHUtBmBIMoBYIKqBEYQeGqBNqBAkBNb_BAJOTEEIDYAKKQCQQoBROWgBOSJMEMMWCAImBAgBHUJKCSSEABiCMWAcIQDOpBmBHgBJSQiCQQ0BH4BVONuBCOlBJLKMmBVCL0BJQHCFsBYsBQWAAcGWeBoBqBqBHiBRoBCINqBLmBZefKRCGiBGYSIJKCFEEIBCOMGTOBEIIJHLCDJBIBHRJDPCEFPJBDWQSAMDEJFHLDCDGCCDKGEDHDEDFDJEADIAAHVCGDFBKDCLGBGOANCOIAGXAGGCDABSQDGHJDCPECAFFHGHFFLGFGMADGDEBHFBVUCLFIBLIDCEEDODSVaRTCRJDCfnBTFJCZUPFJMMEEERHKLLRRAFQLDLKKLOCENGBWCKMEBKHCPIH2BfsBHBLXjBpBZTVpBNBFEEIAHRdFAGXIXDXVCHJDHEILHFYGGMCBAKIOOIOAWPQASGSaOAQJqBSUEGDLbzBdfdjB1BPfjB3DHHnBFfTNTDtBCHODGZMHKXIFCGIJCGGBANICKVIDAGMJBFDGFBBJHFCLMAGECJGIHQGEiBNDVGADHIHGAEKIJCLDCHHJIAJKDSIADECIHYFBBGDCHECKDLIOEAJeNBHMCBKKFCHAIMGHAAGQCIFDFKBAECBCNNCEFAJCGOLHNGCDFKDCDlBAFDFEFPHEDMDDdBDEICHCLFHLEDDBTGDPJAJNTAhBQNCICAIpBeCOLMfCbFpBlBpC_CXTLVEXMTIAFNQLOBKGIOKESNaBGFCEIBHIEAYbIDCVFEBDIBMXKDAH4CnBCNIDDDWZEHQFFBEJGCKNMCGFUMOAELIFDECOaSEBAMOMRYAKJEAINMEEjBYBGIIAIFDXQUCKQmBDNEJMHAIWRKJDDITEBGGADQGGGJsBJBDJDGBADIBCDKKEDFFICDDQBADKFFBCDQTyBhBMACHUAGDHDGBBHGGKFCMIJGCGRBGOGOBGCSHIHGRcfENEIKLOCBTEHMIIFKCORKADDKJWDBAMTMLMVIBBJEVOLFDKEMNKIEKKIDGCAGBKGUBKGgBHCIOCKZNNHXaNOAQHQCCHURBLKPKAIIEJKAEdBHEZGFGEKDAIMCGWSSCFEBGSOSMdJHDEHJOFBGOBAEJAGCUJKMAZIAINFCBJKABHGAIVDCEFGCDBGPMCCEGFLcEDBEECYVCJGABIIEFOGcGLIAIKQJISEACJGBKIFECEMAiBZMCIJIAUZeXcfMHERFFEDGGKLGNFBAFECAJGDAPKRAHYTIlBIAGTOVALWZOfQXUvBElBKLDNGtBSjBGBI7BwB7CHjBGbDBDIFFIFDDEADVDAIBBhBHXLHCLMPHCHHDVNVLEdH9CcFMROXIPOPehBIAUMQESFKVOBUBEdN_B8BNcRAXYTCPFnBsBbJHQHmBHKfBbInBHKzBPhBTDhBGHDLGbPBFFDBFHBDJNBbmBnCYbJfIdSfHRThCMNKRYXUIgBJDRCDbEDVClBDFKtBkBpBanByBlBQtBuBdOAkBVWBIG0BJCdiBnBGTqBhBYLULLhBAHDDnBRVlBVTBFGXGZFXCJMPI_BQFalBYPaRETDRGXSZHPNjBePRPHVF8G8uB2lDBeRePUXOvBIBMHwBSedmBKiBGGBCCGIHOCVMCEWCGKEDEGCFEICDFHIDEIELDDBEBFFIDDDGDFUFJFDCIFODMUMFNFKJJBEFECADOHOAHIAOOCCGINJJIAEIKLMCADIBIHAGJIUACEJCEGWECHDCBFKLFEJBCFJDQECGSJDIMICIeNDHIEBIEBQLHDUIMBXPfDlBdDFGLDJvB5BKLHPQHGNEEIFEPBrBRM8F4e46DAIFAEJEBKbDIAFDADFMEMZOJEHDFIADAEIMLIAHpBRBJTNKGMBGDJTJCSHPHCLFJKIBBENABGDJNGBHAEJBAFVGEEFEIENARLPMAKMFEADEEGJDHIPGHKdMHKAIGIHECUDKIQBYgBUSCCKiBEEEBGIFAKOHCGEBADFBGACNKCWFFGKCEJFDGAWPSAGLGAiB0tB0-CbEfuCGUoBYOU0BmBkC1BEPBdIBGJVZFdhBAdNNQyBkHgpCTUDYEKVICKJWPOHmBGkBFiBSEGFeBYPOTFnBGpBJdQZGVMLDbfGJKQqmCgtCSDAHhBLbTNBHEOSOgnC8xCESIBWKCLDDTJMy_BiqCKGDKMGJZFBOkkCgvBKBBJHAFEAGKFM0rBqvDAFGJRIEICDMg8BuwBHDCQIHGHBDI4nCkxCLEDCQGM8gDmfJFCCFABIMCKunCozCHGGCIICBKssBuvDCFEEBHNBImmCotCHDLDUQGsoCizCAPHAI0mCyyCEHFFBKI8mC-1CEDDFFCGuoC6wCPHAG","4jDqW8JBTNDDNTBDULOFgBLOEYJQEUZ0BT4BLOVEHYZUBYLUVGTSZOFgBhBgBDoBhBePkBlBoBJeUMYHgBUgBwBSKaYVYNce6BDQEoBJYYgBkBJKUmBmBcNQBOPqBgByBCiBNQfSDWEcV8BDSHGOSIWJMEaeHmBCeFiBSQQDSKYAGIGqCLOHqBW4BDsBFKRKNiBJIDWNeBeJUBGIGhCmDRUZQpBSZCLDXNfhBVdflCPRtCvBpBf9C7C_CpBhBcJgBqBIiBeKCQUWAKIEUF0BIWiBFiBMWYBKSIPoBXuBG6BOUAOMGMDSiBuBeKWCYyBeJcCgBDGfGhBiBZOAQMMBIHEJBJIPH5BUDsBLYWOEkBPgBCKMKsBMPEJIEIRQBICWRIHcNMHiBIgBFePKbqBlBWvBZRCnB0BTJlBfHDNGBUNCJIEKBaRKFuBISGiBLWAMRsBNWXQBgBHOPEROPiBPOFcGGmBEcKCOKOEQQIaeIQAOOYeSOYWMYVUFaGmBFGCMcWUiBJQKMNCGiCkBOLwBDSWmBHiCVYRGZGFcSWYaGaQqBIOOlB0BKcSWiCgBaSCIODFACDDBSBEFEGDIIDGREGICHKIAABCDBEEAAFGBDAADBEDHEDDHCHBIKHAGIAHKGGAFGBDGECDAEEEDCKDAEGKDFJGADHICBEGAHIIIOBDEKCAIJGIGCDGEEHAGIDKEKDEHJJOHDIGCBIIDDKMGBHCBEMCDMCDOPBAQJIEKFKEMABCEAFEAASIBJEGMCDBIIICFIIDIFHFCGIAKMFIGQCMFOPDJPHADBCERCKGBDJVBANGHCESNCFHJGABJIEBKGDDECEDBAKEBMABDGEBHEHMFLGAGEBDIMNWAIDHCGJIEDEOBFBEBKEDGOHDBICAHEKMABFEGKJICDDAHHFQCEKMJHDBLIMIFBIQBBIMGGBEHBREJBMKAHGCGMIGAEFSLEKIAIFATECCJGUKBGNKCVhBAJcuBOPCFFBAFENTTGCGBNNFCHDaACJHHKEUJKECCNBPGAIEDAIEJBOCJCBDOEOMCMYAIGJMCRMCESAGKEDEECDEIDLGBEGEJDDBEBFLIDFSDLDUHKSKFLFKHJBCDSJMAHIAMMCEGGNJJICEGIJMCADMHCGHGSAHGEEUEAHBCDFKJFEHBAFFBOEAESHFGMGAIcLDHIEBIEBOLFBcEGHBHGLJBMACIIHFDMGCBFJPAFJaIIJCPEFEGKDCKOHAFCIEBAPOAGFCDJDCDOGCQKVCHDDGEEDAGCADMKNEAENBBEBCEQJDHHCEJNELJMCHBEBQEDBGDHDGBCFGEELGQGFMAEJBIQGBGGDEDBJECIJFFFEFLICAHCGCFCEAGGDQCDHGCEDAJFGJHKDCHFCDHQDFGKCDIEDAECCGBDHQEAFGBFHHGAJBEHJOFGNICBGICAIGDBKGAAHCBCOGBBAALFBAJHCDLOACHDLCCKPRDBEDELCHBDLJFMEGEMGCCCAUZADMBQJJABFHMFADLHBKDMIARJDHGFJGCAFDFEDMKDLGIEJGBFEECDKEBEGENQBJQLGAIKJSDDDEDDDCDJDCFSBAFHAKBDDGDBHMECDBAEAHDAFNCAHECBDKABGEAECEGADEEGBCNDBEFICELHHIJDJIEORDHXFBJEIiBEOZAFFCBDKACHKCFECIECGIIPIDIEAEEDCFFJCDJAIBHPHDPCEDNJADUOYDEHPLIDKGEDHDEDDBJCADGACFVCGDDBIBGNGMALCMGAGTAEGCDCBOQDEFHDGPFHEHDDLEDGKADGBCBFFBTSCJFGAJWFSTYPTATFbhBPFhBULFJKKEEEPFKLLPPCFMJBLIMJKCELGBUAIKEASduBbiBDGHXlBlBVPTlBLBFKEHPXDBETITDVRAHHDHEIJHFWGGIAKIMMIMBWNMAQGQWMAQJkBQSEGDLXtBbbXtBrChBrDHFhBFbPLRFnBCHMDGVMHIVGDCEIHCGEBANICIRIFAGKHBDDEFBAHFFALQGCLEKFOGCeLDTGADFGHGAEIIRDCFHHIAJIBQGKJWDENMBHIKECJaNBDKAAKIFCHAIKEFABGQCGFDDMBAJLAEDAJCEMHFNECBDIHfAFDDEFNHEDKDDZADCICFCJDJJEDBBTEBLJBHLRAdQNAICAIlBaEMJKbEZFlBhBhCzCVRJREVKTGCFNOJMBKGIMIEQNYAGFAEIBDGWXIDATFEADGBMVIBAHsCjBCLIDDDUVCHQFFBCJGEKNKCEDSKOBCHIHDGEMWQCBAKOKPWAIHGAGNMECfWGUFDTOSCIOiBDLEHKHCISRIHBBITIEABOGGEJmBHADHDEBBDKDKKCDFFICBDMBKJDAAFOPuBdIAEHSAEDFDEBAFEEIFCMGHIAENAEKGODEESHGHEPabCNEIKLKCEXKIGFKCMRKCDDIJUBITMJITIBCdMJDDIEKLKGCKKGBGGBIESBKGcFCGMCIXLLHVYLoBFUXBJKNGAKGCHKBAfIdGEKBAGKAEUSQEFUeKZJFBCHHMFBGMBAEJAICQJKMAXGBIJFABHIAAFEAIVDCIDBBENMGGFLYGBBEECUVCHGABIGEFMGYGJIAIIMJGQOJIIFECCKAeXKCIJICQZ-B3BEPFFEDEEKJENFFECCHEFANKNAHURCRGHDBEFGAQvBUXMdQVSzBCXGLBLEpBQhBEBIzBqBzCHfGZDBDIDDGFDDEBDRDAIBBfHTJHAJMNFCHHDTLPCJFJBPGJAJJbKHAFFCBDGDDNKHCPKNLHAHMJDFHCXPEZJJAHLANNPDKBYICFDACFIAAHBHDCAJJCTJBCBFKAjBHZRALFBBFdHDHZQjBDFCIEASGDCKCeDWNGBFOfFPJMASRUdMLDGJIBCRMPPEVHGHGEGZRGNUIIIABYNBHKFBFLEXHLEDHJGBDHCHFFFGDHDMTAXKGKVaPgCJSlBKTHlBGJDlBQNCbXRCLHRAXXSLGlBmBpBFJTPnBTBJtBHHGFFNGRBDGPCJKEOPCRHFEJJPCLHNSJCVLLGNBHIPBFGFLfFJGPHJCLFJGFKCOHqBHBLMLADIJCHODSJGLFTOFALQJIHCJFJOLBFEdJjBeDBPIJBJKLBHENADGJDAKQYG4BSJSVOBGFUEMFcBIIEHKKCKhBElBsBNMEQYDSIFWKKCMJWJEXYNcCGJMBQNSBQNQBQHEQKBSHMnBIrBkBZDRCJHTElBRLHTETDLIZNvBjBRAFKTGNOTELQRGLBZQRFVMNDhBUJBNIfELNnBXREPPPBjBzBNBHXPNPARLPELHTALHTARLJORGPSPARNPCZNLNjBXFRTNJRGRLfRBHTJAHVLDATNFHNNBFPTDJNREJOTGDFqFulBo7DFBIHIZBIHJKCKVOJALIAFCEGMJGAHjBNDJPLICQBHRJCQFNJCJDHGIADCJCDEDHJEBFBEHBADTEEEDCGELAPJNKBKMFEIJBFGPEFKZKHKGMHGEQDKGOBUeSOCCIgBEECDGIFAKMFGCADFBGCCNKCSDFGKACHDDGASNQAGJGABJiCknC8qDjBKNDTLf8BBQEAAMDEECJSEEDGGAAEGBBEKiBIODFEGGEMGKKMPGVFlBgBhBBLVLBLCFiBbWgpCwoDSRHBBJTDLLNEDGGGLAWmBa6iDALiBCMMLUWMTDNKNLCFGCJDDHCQwoCwyCKDAFbLZPLBHEOQO-oC82CGOIBSICJDDPHMwhDqBGJMCATROFMWklB-zDDCCGSBIICJBDJCBDLAGCU2iCsmDHEIICDIBFFIDJFADHGOq7BssDECFMKBAFKJNDIinCs9CNIEKMFKu-B8pDHAAISDDJQitB6yDANGFHAFGGCDGCGK2wB8wDICCNTMAEKqiC8vCKIBIKGJVI2vBgvDLLHAQQMg_Bo5BHDCOIFEHADKy9B6pDGGGFBDHBIspCg4CFIMGCBMmmC83BIBAHNECGIFKylByzDMKIJFEADMy_CspBHDCEFAAGKCGyqBwyDPBDII06BktDHCJCSEKyhC-kDCDNDFFGKI4jDyCGDCNDEG2pCm2CNGOEG4vB0vDFNHAKyxBixDAFCEAHLAIkoC2yCJDDAUMIgpCu6CAHFBAKGsjD-BASGAKuiC2sDJCEEFCOBGoqC63CALHAGysBsyDLKODI2oCu3CEHFDBK","0oDsSsILFPGPJNCLIDJLCPHPICUFUNOLCHUTQAMdoBVAvBWbHPQXCRUGQNcPQESJUOSKcQMHUISFSESOIGYSQHiBESYUEUcSQcmBeKYUESYSCMWrBDNFTCBOiBuBeESMUuBAedsBPKFUpBMVWVFPTFXhBflBXvBDZSKWlBFJNTHHLRSLeKSAcNWBc1B6BPIIUKSOMGSiBgBcHsBdWMQCeYUBQKSHWAgBOMKYHWBURCSOUuBGWcSKWBsBGNUEaVmBFafcJgBqBGiBcKCQUYAGEIQD6BIWgBHkBMWWAKQINoBReFUIwBQYAOMGMDSgBuBcMWCWoBWMGAGJWCcDKdIfiBZQAQMKBIHEJBHIPH5BWBsBLYUMIkBPgBAKOKsBKPEJIEIRSHJlBFfQdDfCXMhBFLFLRBJVVJHNCHLHQQWDKMUDGdIdlBTRA1BnBjBVAFdHDAFFBBHPHFVdA1BKZQdGTgBHEFBJMIEAMIIWHeIDYOYAWeQwBCEMgBIGICSQSeBSMSEGaGCKUEeOYFMEUQKGQEUPGBUNCJKEIAaPIFwBIQGkBLUCORqBNYVOBiBHMPERQNiBPMFeIGkBCcKCMMOEQQIacIQAMQYeSOWWMYVSFcGmBHECOaWUiBLQKKNEGgCgBOJyBFQWmBJiCXYREZIFcQWWYIcOqBGOOjB0BIcSUkCeaQCIOBFBCBDDSBEFEGFIIDGREGKCHKGAABEDBEEAEHDACFDGDHGDFHEHBIIHCGGAFKGEBDGBDGECBACEEDCKDAEEMDHHGBDHIEBEGBHIIIOBBEICAIJGKGADICCFAGIFKEKDGHLJOFDGGEBGIDDKMGBHCBEMEDKCDMNAAOLKEIDMEMBDEEADCACQIBJEGMCDBIIICFIIDIFHDCGIBKMFIGQAMDORFJPHCDBCEPCKEBDJTBBNGHCESNCFHJGABJIEBIGBDEECFAAIGBKABBGCBHCHOFNICECBBKMNWBIDHCEJKEDEOBHBEBKEBGOHDBGAAFEKMBBFGGIJICDDAHHFQCEKMJHDBLIMGFAIQDBKKEMHDTEHAMKBHGAGMIGAEHSJGKGAIHAREACHGSKBGNKCXhBAHcsBOPCFFBAFGNVTGEGDNLFCHDaBCJHHKESHKCCCLBPGAIEDAKEJBMCJCBFOGOKAOYAIGHMARMCESAIKCDEECDEGDJGBEGELDBBEBFLIDFSDLDSHMQKFLDIHHBCFQHMAFGAOMACGINJHGAGIILKCADMHCEHGQAFGEEUEAHBCDDIJDCJBCDHDOECEQHDGMGAIaNDFIEBGEBOJFDcGGJDHILJBKAEIGHDDMGCBFJRCDJYGIJCPEFCGMFCMOJAFCKCDAPQCGFADHDADOEESIXCHDBGCEDAGCADMINGAENBBCBEEOJDHFCCJNEJHKAHBEBQEBBGDJDGBCFGEELGQGFMBCHAGQIDEIDEDBJECGJFDFEFLKABHEGADCEAGGFQCDHGCEDBHDEJFIDEHFADFODDEICBICBAEEAGBDHQCBDIBHJFIAJDEFJMFGNICBGICAIGDBKGAAJCACMGBBAAJFBAJHCDLOBCHFJECIPPDDGDCJCHBFLJFMGGEOECCCASZADMBQJLAAFHMFADLHBIDOIBRJBFEFHGAADFFGFKKDLIICJGBDEECDMCDGGENOBHQLGBIMJQDDDEDDDCDJDCFQBCFHAKBDDGDDHMEEDDBEAFBAHPEAHECADIABGGACCGGBFGEEBCLDBEFICELHHGJDJIEORDHXFBJEIiBEObADFADBKAEHIAFEEKCCIIGRIDIEAEEBCFFLCDJAIBHPJBNCEFNHBDUOaDEJRJKDIEEDFDCBDDJEADIAAFTCEDDBIBGNGMALCMGAGTAEECDAAQODEHHDGPFFEHDFLGDGKADGBCBFDBTSAJDIBLYFOTYPRATFbfPFfUNDJKMECCNDILJPPCFMJBLKKLMCELEBUAIKEBQbuBbiBHGFZjBlBVPRlBLBDKCFPZBBETITBVRCHJDFEGJFFUEIKAKGKOIMBUNMBQGQUMCQJkBOSEEFJVvBZbXvBnChBpDHFhBDdPLPFpBCFMDEXMFGVIDCEIJCGCBALIAIRIFBGMHBDDEFBAHHDALQECJGIFOGCcLDTGADFGHGAEIGRBCHHHIAHIDQGKJUFELODJIMEAJaNBDKABIKDCHAGIGFAAEOCIDDFKBAJJCEFBHCEMJFNEEDFKHfCFDDEFNHEBMFDXADCICHCJDHJEDDBRGDNHAJLPAdQLCGCAIjBaEMJKbEXDnBfjCxCTRLRETITICFNaLYUQNWAGHCEGBBIUZIBBTDEBDGDMTIDAHqClBCLIDDDSVCHQDHBEJGCINKCGDQKOBCJIFASWOCBAKOKNUBKFEAILKEEfWGSFBROSCIOiBFNEHKFCISRKFDDITIGCBOGEEHkBJADHDEBADIDKICDFDICBDMBKJFBADOPsBfIAEHSBCBFDGBBFGEIFCKGHGCEPAEKGODEEQJIFCPYbCNEGKJKACXMIGFICMRICBDIJSDIRKJKTIDAbKJDDKEILKGEIKGDIiBBIGcHCGMCGXLLHTWLoBJSVBJINIBIGEHIAAhBGbIEIDAGKAGUSQCFUeKbJFBCHHMDBEMBAEJAICQJIMAXGBILFCBHIAAFEBGTDCKDDBENMGGFJYEBBEEASTEJECBGIEFMIYEJIAIIMJGQMJIGFEECKAcXKCIJGAQX6B5BEPFFEDEEIJENFFECAHGFANINAHSRCRGHDBEFGAOvBSXKdOVSzBAXGLBLCnBOhBEBGzBkBzCHfEXBBDGFDIFDBCBDRBBGBBdJTJFALKNFCFFFTLPAJFHAPELAHLbKHAFDCDBGFDLKJAPKNLHAFKLBDJCVPCZLJCHLANLPDIBYGCFDACDIAAJBFDCAJLCRHBCBFKBjBFZRAJFBBFdHDHXSlBDDEICASGDEICeDWNIAHKdFPHMAQPWdMLDGHIDCPKRPGTHEHGEGZRGNUIIIAAYLBHKHBDLCXHLCDFHEBDHCHFFFGDHDMTCVIGKVcJgCLQjBMRHlBIJDjBSNAbVRELHRAXXQLGjBiBrBFJTNnBRBLtBDHEFDLERBFINCHKEOPCRFFEJLNENFLSJCXLJGNAHGPBDIHLfFJGNHJCLDJGFKEOFoBJAJMLADKJCHMBUJELDROHAJQHGJEHFJOLBDEfHfeFBPKJBHKLBHENCDEJDAKQYK4BQJSXOBEFWEMFaDIIEHKIEKjBGhBuBNKESYHSKDUIKCOFUhBcLeCEJOAONSASNOBQFEOKAQHOlBIpBmBZDRELJRGlBPLJTGTBLGZLvBhBRAFMRGNMTGJQRINDXSRFTMNDhBWJBLIfENLnBVRCPNNBlBxBNBJVPNPCRLPCLFTALHTCRLJOPGPSPCRNPCZLNNjBVFRTNLRGPNfPBJRJAJTJFBTNDHNNBFPTBLNREHOTIDFTADTNDFNTALNNEPTLBHTLNNGNFbKTLNGPLLCJNoFysBm7DFBIHIXBGHJKCKVMJALIADCEGKJIAJjBNBJRLKEODFRJCQFNRBJIIBBELABGDJLGBFAEJBCDTECEBCGELCPJNKBIMFEIJBFINEHKZKFKEMFGEQDKGMBWeQOCEIeCEEDGKHBKMFGCCDHBGACLKCSFFGKACHDDECUPQAEJGABJgCwtCkqDhBKhBPd6BBSEAAODCCCHSEEDGGAAEGBBEKiBKMFDGGECOGIKOPEVFlBehBBLVLBLCFgBbWqvC2nDSRJBBJRDLLNGDGEEJCWkBaqlDAJiBCMKNWWKTDNILJAFICLDDHEQquCiyCKFAFdJXNLDHGOOO6uCq2CGOIBSIEHDFRHMkkDkBQBATRODOEAWksBg0DBCCGQBIIEJBFLEBFJCEAUipC4lDHGIICFGADHGDHDAFHIOuiC4rDNBDIGCHKMABHI6sCk9CCIKFBNK-kCspDHBCIQDDHQg0B0yDBLIFHAHGGCDGEEKw3B0wDICCLTKAEKkoC0vCKIBIKEHTIu2B8uDJLHAQOMokCu5BHDEMGDEHADKikCqpDGGGFBDHBImhC0sDPGSCCDIqvCu3CFGMICBKysB0zDMIIHFEAFMwrC83BALLGAGIHBIM2jD8oBHDECFCBGKAGwxBsyDPABIGyvC01CNGOEIqmDwCGDCNDEGy2BuvDFNHAKs4B6wDAFEEBHLAKwnCqkDMCCAPHBDI-tCmyCJDDCUKG-lD8BCSGAGwzBmyDLMMDI0uC82CCHDDBKI8uC65CEBBHFE","0-CgKuPNyBQEyBA2BoBOCcaOEWFOMGMEODuCOgByBN2BOaUEKGAAQaIRgCPkBJKHeQmCOcKGAYUISHgBuBmCmBSeAWIOuCmBLqBGqBFQtBOvB0BlBaCEDEGABQSQDCEKNINBNKXHbQ7BWBkBCeHYJOWGOKK2BTyBCQSM4BOeFKUAOHCHQFeTeCQQeD4BKwBNcfanBGHIXANGvBsCvBcFKJAXRrBNJAPGNMhBgCJIbLZVTFPPLDVMBeTGPOIODECIDSEIXSDkCMaM0BRiBGIBMNYJsBJMLYbSDIByBLWXIZYV2BZaDoBKK2BCEBsBKEUQSIYaMOSaWOYAUaiBSGcSWiBmBQKFIROLcLsBG4BPICWoBiBcUDQJGCIHaMQXGK8BWoBWURsCLaeIFYBYHWNWDcRcHiBdGVARGJGAqBYiBgBoBIQMaIgCGEIQMzByCQsBce2BSMKmBMoBYCMKFFISHHABDEBFDMCBDSBEJEACKFMMFIdAGGEGDBGKBJGGCBGFBAGKAAFEDBGGBAHEAEDBDFECHDIDDEDFBEACHHLGNDOEAKNCIEBGEJQGABIGBBFCCCHCGCDDKGCFCEEIFBIEECDAGFAEIGFMAFACFHHEDAGGDDJFBCAKABGEDBIKBJEBKMKICMFDGOCCOPKOICFKCEJAIIAEFCEMAIHAGIDINPNIADFKHECDMEGEDBMECAFGBDQOIGBDJEFGUEHCEMBFQEGRADEBDAWBIHBDIGOHSISBDEEAFEAAQEKKDBENCAGIECIEFDMMEEICJCICBIGFOJNHEKOBMUHMISDGESHUbHNJDHHHAEFDEGZCOECEFFNfBADCCDTILEGaVCJLPICDRGBDEEGGBAOEFECFEGCBEHBCQGDQBBDKEDLELSJAERIAGGDDOSVOEUHKHDAHGEHDDGDKIEBDEUDJBEBSEFKUNFBMCDFCFIOSBBHGIMNMAFDEFBHLHSGEDCIGCFEEAUPNFDPMQMJFKEEWDCDBOQGMBGLHbGNASOBLKCKUKIAGLaRIOGCGBKLAbEAENEBAUIMMFCJGJQAlBvBCNQgBcgBGLOLCHHBBJIVhBdKGIFVRHCLDoBDCPNJCBOGcPQECCTBVMAMGFAMGNDSENCDFWCBAKCHGMAKOAKaMKDCEKIFCHMEGDbUEGECEDGGODKMCDIGCHGKCFHJCCAFIAEIGPFDAGDHHKFDDGFHIABBICMHHADHHEKJUDKKCMECOJJHHCONNAEJIABDUJGCEFICLMCUSAEIKTLHDFMCGKGDADGJMBECADKDIJEINKUEIDCENEGGeECLDBBGDHMPHELACBAHLBUEBEECaNHKUIAMmBVCBFHMGFECIGDURJDMAOIQDKLFNKRJCDDQBAKGCINFDQKEDDBDLZAHNUKQAORAXGJEIMHGCCQUNCJCOEFAXWAIHCHFFHCAFYGEIASGJARIHALFDKEEFAIGBHMCIMTIBGTFDGFGIMNIBFLJCCLRERLQCLDGBYGDDIHLFEDECCHIEIRCMGADGGGIJKCIDBJEFAMWKBGKDEHBNGCKPFADHHIDNFDOAFFEFEKAHGGDGCEMHWAEDJAAHKCGDDCBHCHFIPJADMDELHCFJWFHIOAFMEECFAGGCBDGACBFFAFEAGGOBAHKBJNFAFMBDGFDFDGJNSLENGDBBMCDKOCAMCFGBBSIBANEAEOBEKBDAEFDJHDEDFAEBBJLEHRMDICELHREECHIDCNZDDIFGPELDHRPHSGKGUGEECASfKHFFEBUDADKAKJPBBFJKAGHCHRJBMHQOEBEFJLCHPFJKHNIAAHFABHIHCIQIHJAHMKCNIDFGAEGADEBMGDIIGPBFWBLYRKAMMFEJYFFHIFHDEFPFEHDBKCEHMCCJLAODFFKFFJUEBDEBDBGAJDAJFEHFJICNEEAFMBBMIBECIKBHGAAGIDCTFBGJMCGPJFDHKPFPMISbDLXHLAFNIKSAMGUAGTOVAHJCDDOBELOCHGGIBGGCKMGFBHGFBHMDMEAGGDEJJPCFNAKDLVNFVGGHTNDDgBSUAQFGPFBDHPDCDIECFOGEFHFEDHFJCDGAHMAAHfCIDFDGACFECCPGAADKSBTEUKBGLDPEBCGGCDCBWWFAJGANFEDBPGCAHJJGDCHHHPIFKOADIDEDJFATMJOCNHMBRKFEGEFQDWZAFiBXDDVGZLFCrBxBXFNGhBcTHLQQEEEVFMTRTVCHUPDPOOPQCGRGDeAOOGBKLBDGDANIJOFKLsBbwBLIBCHPbXZ5BfZZ5BPBHEGKBLVlBDBGbOfDfZALNDJGKPLHgBGKQCDAQMQUKSBcXUBYIagBSAWP2BWcCGFRjBlCjBrBjBzBhCXpBb9BJnBV1BLHzBFrBVTZJdBdEJQFGjBKDGHKfKHCIMNCIGDELDFCDKECRIJKHAKOPBFFIBDFABJJHBRQAAEKCBHCHIOFUIEqBTHdIADJGLKAGMELGBANDELLJMBLMFMEBEOAAFGCILgBHDDIDALICKFLMMAEEANMBGJUJDHQCAMGHGACLCMOGJAAIWCIHDHMDCGCDAPRCGHBNCIEHKABFIBNRGCBHMFADvBCHFFIHJCHFDJGFKCIDABFlBAFGMALENFNNGFFBDDCGBCVEFDANNAPRVArBaTEMCAKbcXOGSNQpBITARF7BtBXfzC3ChBXPZCfObIAHTYPWASWMCYPADgBBKJAGMDJMEBelBKDEHHJCNFICFDEADIDGVKLMDBLuBTCJ-BbCRKHHBINUVCLYJJBALGDIEAJMLOEGFcOSDENKJDIESaKKKEDAQUODMFACIJMBOJICKTQGCCELMJAXUAKMKBKHDBGPEJMMCOBOWoBHIDCCRGLQJEGEDGMIAIXOLDFECIZIDGIADKIQGACLgBDGHSBAHNDIDDDODDDSMEFHHMEFFUDAFMHHBCFSZeTAFEEGLECSROAELaBGFJDIBBJIGKJEQILIECDGVBISGUDGEKHIAQPEZiBpBCTGKMRGEMBDHGFFRLHFJFNCLpBIxBtDJhBF3CHRRVPFTKd4BboCL2CLYRGpBNtBxBXRbAVMnBqB3C0FlBiCJEjBVhEVjDjBXBpDOlBDPJHJb5BJJNFlBkB1BOtDkCzCcnCMjBS9DgEnI8GtBgBzBQhCAtBJfNvBhBVVTdRzCDJFFHCRYzC-EZgBjBclBWzBOfBjBRVRxBzBpC1DXXjBT3CnBhCpBvBhBlC7BlBbtBRnDbfkB6Ho6By5DAOFBCLIDKlBDKBHFADFQCKXEDAFSPELDHKAFCGKQPKBFHHvBVBLJDNDIJADGIQBIDLDCZPGaJVNEPFDKHEMDDGPCDIFDEAFJHAHKBJBGJDDCAHREJGEGFAAEKEREDFRDBDTSBMQJGADGEGNBHMXIJQBBXSLCJQAIGCCIJIGaFOKUAiBQEeUWAEMaBUEGEDKIBEHAOIABFMFEGEBCFLBGBECCTOEcLAIHCOABFCBCGCLHDIAcXUFJEOAGPKBQ8qD84BUHAJrBNnBVPBJISUOksDq_BIWMDcMCNDHbJYs5B8uDFCCKaFOKCNBHRGDHNEGAHCckkDm3CGANIGBBIEEGCAHMBHHKHNHAHLIUo6C4gDJDDOIAJSQBBJIDAHGDMqpD2pCGOMDAFGCFTayqCgpDEDBFCAELJILAHKCGGDECEDGASklCmsDBTKJLAJMACIBDKEIMo-C88CFDFECMaFHPM2hD01BOGBMQIPfHBOykDyRMHBKKAANLBHII4oComDTTJAYWIwgCqsDcHAFZCO-8C68CGAFGKEIJBFNDMu6CoUNDGUKJGLBDOitDm-BNGDGUECDDBEDI-oC-mDLPLAWWI-jC4rDDMSFALOg6BmuDIEKIKNHGCDDBK84CkiDRIDDFGcEM-sDihCHADKKAKKCDK0rCipDCHEGBLRAKsiD43CCRBDHQCKK8hDg1CSECBVLFFI8tDy9BRBBIWAOqkD6gDNCGGHCGEKHECIwqDk5BPFDCcQIwsD4kCAPJACOI-nC2pDFBJMOCGiuD2gCATJCI6rDmgCELJFBQIujD64CLFDEMKIqnC4pDEBILNGIgrDm5BFCGMGH","86C6JmIN0BSG2BB6BqBQCecOEYFOKKOCQDyCQiB2BP8BOaWGKGAASaIRkCNmBLOHeSqCQeKICYUIUHiByBuCoBSgBAYIM2CoBNuBIsBFSxBOxB6BnBcCEFEICBQUQDCCKDAJKPBNMZJbSrBSPCFGBmBEeHcJOUGQKO6BX2BEQUO8BOgBHKWAQFCJSFgBTgBCSQeB8BEkBGQNehBerBGHKZBPGxB0CxBeHMJAZTvBNJBRINOjBkCJKfLZXVFRRLDXMBgBVIPOIQDECIDUGKbSDqCOcM4BPkBEIBMLaLwBLMLadUDKB2BLWXIbcXuBAMbeDqBMK6BCEDuBKGYSSIacMOUeWOaAWckBUGeUYiBqBSIHKRQNeNuBG8BRKEWqBmBeWFQJGCKHOIOCMVEBGKiCYqBYWVwCNeiBIHaBaJYNYFcTeHkBfIXATEJGAuBYYaOIqBISOaGmCGGKQO1B4CQuBKQUQ6BSOMoBMsBaCMKFDISHJAADEBHFMCADSBGDBFCBEACMFOKHKdAEIEGDBGKBJIECBGFBCGKAAFEDBGGBCFBBGACFBDFGEJFKDFEDFBEACHHNENBOECKPEABIGBGELQICDIGBBFECAHCEEDDMGCFAGGGHBKEECDAIFAEIIHKECDHAEFJHEFCIEDBJHBEBKCBEEBBIKBJEBKICEKKAMFDIQAAQPKQICFKEELAIKACHEGOAGHAGKDIPRNIADFMJECDMEIEDBOGAAFGDDSOIGBDJEFGWEJCEOABEECHKEGTABEDDAYBKHDFKIQJSKUBFGGBHEAASEKMDBENCBIKCCKEFDOMEEICLCIEBGIDOLNFEKOBOUJOISDGEUHWdJPJBHJHACFDEGbCOGEEFHRhBAADECFVINEIeZAJLPKCFTGBDEGIGBBOGFECHEICBEHBAQIDSBBDKEDLENUJBERIAIGDDOSVQCUHMHDBJGGFDDGFKIGBFGWDLDGBSGFKWPHACBMCDFCFIOSDBHIKOPMAHDGFDHLJUGEDAKICDBBGEAURNFDROQMJFMECWBEFBQKIGAMFGJFfGNBSSBNMCKUMKBGLcTIOGEIDEJGBBdCDEEENEBAUIMODCLILOAlBxBAPSiBekBGPOLEHHBDJIXTVPJKGKHXRJCLDQCcFCPPLCBOGeRSEECVBZOCMGFAOGPBUCPEDHaEDBKCHGMAKSCKcMKDCEKIFCHOEGDdWEEEEEFIGODKOEDIGCHGMEHJJECAHGAGKGRFDBGDHHMFDDGFHIABDICMJHAFFFCKJUDMKCOECQJLJHCQNNBCHIABFWJGCGHGELMCUCESDEKEBDFKNFHFADFMAIMGDBFIJOBEEBFMDILEKNKQAGEGDCELGGGOBQEBFEFBABGFJOPHEPBEBAFNDYEBGECaPHKEEQGCMoBXCDHFOGDEAIIDUTJDMAOISBKPDNKRHBDEDFQBCMECKNHFUKCDDADPbCHHAHUKSAORBJEHBHGJGIMHGAESUPCJCOGFBXGEKHIEIJCHFFHAAFYGGIAUGJATIHCNHDKEGFAKGBJMCIOTIBGXFDGDGIOPIBFNLEENVERLSCLDGBYGDFIHLDEFAEGAAJKEGRGGBEGCDIGEKJKCIDBLEDAKYMBGKDGHDPGCMRHABFJGDNHDQAFFEFEICFEGDGEEKJaCCDJBAHKCGDBCDHEJHKPLADOBENJCFJWHHKQAFMCEEHAIGCBFGCEBHHADEBGIQBBJMBADLJFADMDDGFDFDGLPULGPGBBDEBEGCBBKOEAKEFGABSIBBNGBGQDGMDFAEFFHCDHDEBFBEBDDCFNEHTODICELJRGECHIHCLbFDKFGRELDJTPHUGKIWGCEEAUjBKHFFCBWDAFMAKJPADJJMAGJEFTNBOHQOGBEHJLCHPFLKJNKAAHHBBFIJEIQIHJAJMMCPKDFGBGIBFGAMGDIKGTBDYDLaTMAMOHCHSHAGIFFHIFHFEFPFEJDAKAEFOACHNBQDFFIFFLUEBDGBDBGAJDBLFGHFJIANGEBHOBBMIAECKKBHGBCIGDEVHDGJOEGTJDDHKRHPOGUdFLZJLAFNIMSAOGWBETQXBHHCFDQBENOCHGIKDGGCMMGFBHGFAHMFMEAGGDGJNPEFNBKDNXNFXGGHVNBDgBSWASHEJDBGDHBBHRDCFKEAFQIEHJDGFHFNCBGAHMAAJfEGDFDGBEFECAPIBADKUBVEWMAGNDREBAGICFCAYYFAJGBDDDEFFEDDPGACFLLGDCJHFRIFKQADIFGBLFEBDTOLOCPHOBTKDEGGHQDWbCHkBZFBXGDFVFFCADJFlBpBbHNGhBeVHNSGEMAEEPAHFOTTXXEHUPBROORSCGTIBgBBOQGBMNDDGDANKLOFKNSHKLSJ0BLIDCHRdXb_Bfbb9BRBHGGICCDNXnBDBIdOhBDXTLFCNPDFIDAKRLJiBGKSCDAQOSUKUBeZUBaIWUAIGGUAYR6BWcEIHTjBZPxBVtBnB5BlCZrBdhCJpBZ5BLH3BHtBXVZLdBhBCJUHGlBKDGHKjBKHEIKNEIGDENFFEDKGETGLMHBKQPBFFGBDFCDLJFBTSBAEIEBJEHKOHYICuBVJfKAFJILKAGMELGBAPDELLLMBLOHKEAEOCAHICIJgBLDBKFALICMFNMEEKDEEANMBGLWJDHQAAOGJIACLAMQGJCAIWCKHDJMDCICFAPNABEDBIHDPEIEHKABFIBNTGCDHOFAFzBEHFHIHJCHDFHCDGFKCIDABFpBAFGMCJEPFPPGFDDFBCEBEXEFDAPNANJDHXAvBcTEMCAMbeZQISPSrBIVATF_BxBZf5C7CjBZTdCfOfKCJVWPSDICWYMCaRBDkBBKLAIMFHOONUbMFCJHHCNFGCFDEADIDGXKLODBLwBXEJgCfEFBNKFFFcjBCNYJLDELKEEFHXALNDVVFA_BmElBoCLElBVrEXrDlBZAvDQpBDRJHLRpBLRLLNFnBmB5BQzDqC5CerCQlBU3E4ElI-GvBkBZKjBGhCAvBJ1BXfXnBpBPlBLhCBJHFHCRa5CqFbkBhCuBlBQdGfBTHrBdnCpCvBxCPXZXnBV9CnBnCrBzBjBpC_BpBdxBRvDdhBoBwIutComCZPlBN1BzBnBLNJP1BDjCOJKACJGAIJAJhBBBHNHRDXQxBPLXJFlBcNEZTVBPLhBCLIZZHbRNDNLXEHYFMJUlBEXIBgBVVlBGLSNENBVMNsBRQVoBbORK5BILJhBgB1BAFPBnClBSLSXqBZKPSpBElBSzBDfEHXhBBRUfcJURYQyBQAQYoCIoBHaQcBkBJYEKKQJEcoBMEoBFMEaMYUOAiBQOBaMKMYKMRAYWMboBjBShBaXiBHUBWKsByBqBKOEa6CWcBQLICMMQiBkBkBEMAcJajBgBLgBXkBHYbYBcDCLoBLOBOVF3BE5CiBBWOUDWlBsB6H6-Bo5DAOJDMNCNKbDMBJFCFFSCKZGDBHURELDHKBFEGKSRKBFHJxBXDLJFPDIJCDGKSBIFNDCZNEaLXLGRFDIJGODDGRCDIFDEAFJJCHIBJBILFBEAJTELGGGHCCEKETEBFTDDDVUAMSJEADGEINDJOXIJSDBZSLCJSAKGAEKLKGaDQKWBiBSGgBUYCEMcBWEGEDKIBGJAQIBBDMFEGEDCFJBEBGCCTOCeLAIHCOABFCBCGCLHFKCebUFJGOBIPKBUmyDszBWHBJTJZDrBXRDJKWWmBSOyzDq6BKYMFeMCPFHbJY49B6tDHCEKcFMMGRDHRIDJPEICJAgBorD-zCIAPIGABIGEEACHMBHHKHNJAHLKAGEBSygDk-CHQKALUSDBJIDCHGFI2wDslCIQSLFRMilDk6CFDFCAOcHFPekwCqnDEDDHECAHGBBDJINCHKCGGDGCEFEAUqqC4qDBTKJNBBIHECEIBFMGIMqoD-vBQIBOQGPfJBOkuCqkDDHPLLAKMCDOQOkgDsMHFFAGWKJGNBDIqmCwqDbCDOgBJO4jD45CBMEBDGKEIJBHQ0-BotDCBKKMPJGCFDBTEOi_C6_CDGJBFGeCBNDEIsuCklDNRNAaWOy0Di5BNIDEUGCFDBEDIipCqqDDOSHALQw0Dk8BHCDIIAGKGBAECDU4rDw-CDHHCCBJEAEGCHCGEKJK6zDigCGAEFFLHEI-xD6zBJHPBcSOoxCsnDCJEGBLTAIICBI21D47BAVJABEK8oDyxCSGEBZLFHIu1Du4BTDAIWCIotCuoDCLFBLMIopD20CGDAVHQIqzDm7BCLJFBQIyqD21CNFBEMKI0sCkoDGBINPIIuyD6zBJAGMGH","0-CmdiNvBmBCEFEIBBUUSDCEKDAJKRBNOTDJHdUtBUTEDsBCgBHeJOWGOIQ2BAKX6BESWMgCQiBHKWASHCHUFgBVkBCQQiBB-BGoBGQNgBlBgBtBIHIbAPI1B4C1BgBHMJAbTxBPLARIPOBORWPmBLKhBNbXXFTRLDXMDiBVIRQIQDGEIDUEKbQAEDwCQcM8BRmBGKBOPaL0BLMLcfWDKB4BLabIdeXyBAMdgBDsBMK-BCEDyBMEYUUKceKOWgBYOcCWcmBWGgBWakBmBUQJITSNgBNwBEgCRKCauBoBgBWFSLGCKHQIOEMZGAGKmCYuBYWV2CNeiBKHaBeJYPYFgBVeHoBjBIXAVEBAHIAwBaYaQKsBIUOcIqCGGKSO7B-CUyBKQWS8BSQOqBMuBaCOKHDKUHJBBBGDJDOCADSDGDBFCBGACMHOMHGFDBGFBJEHAGIEGDBGKBHIEABIFBAGMAAFEDCCDEGBEFDBGACFBDFEEHFIDDEDFDEACHHPENBQEAADGBDDGAEFCABKGDIELSGCBIGBBFCCCHCEEDFMGCDCEEIFBKECCBAGFAGKGHKECDFACHHHEDCGEDDJFDCAMABIEDBIKBJEBKIEEKMAMFDIQAAQPMQICFKEELCIKACHEGOAIJAGKDIPHJJFIADFMJGCFOEIEDAOEAAFIDFUQIGBDLEFAGEBCSGHCEOBBGEAHMEGTCDEDDCYDKHBFKIQJSKWBFGGBHGABUGKMDBGPABIKEEKEFDOMEEICJCIEDIIDQNNHEMOBQULQKSDIEOJIAWfJPLDHJHCCHDEGLFFGLEQEEEHFPjBAAFCCFVKPEIeZCLNRKCDTEBDEGIGBAQGHAECBFGGCAEJBCSIFSBBDKEBNCNWLBGTICKGFDQSXSCWHMHDBLGGHDDGFMKGDFIIAOFLBGDUGFMWRHACBMCDFEHISUDDJKKORMCHFGDBJPJWGGDAKGCDABEGAWRPFDTOSMLFMEEYDEDBQMIGAOFGLHfGPAUQBNMEKUOKBGNeVKSGCIDEJGBAfADGEEPEBAWIMQDALILSApB3BAPUmBekBIPOLEJJBBJIZVXPJMGIHXTJENFQCeFCRPJCDQGgBRSEECXBZOCOGFAOGRBWCPEFHcEDBMCHIMAMQAMeMMDCEKEFGBCHOEGDdYCGGCEDIGQDKOEFIGCFIKBDEBJLECAHGAIKGRFDBGDJHIAGFFFIFJIABDIEOJHAFHHEKLWDOMAOGCQLLJHCQPPAEJIABFWJGCIHGCLOCWCESDGKCBBFKPFFHBDFOAIMGDBDILODGGBHMBKNCKNMQAGEIDCENGGGQBSGBHEDDBBGDJORJGNBEBBHJADDYEBGECEDYLFKCGSGCGDDEKqBXCDHHOGDGAGIDWTJDMAQISBELIDFPKTFBFGDFSBAKGCKNHFUKEDDAFPdCHJAFWKUAOTDJGJBHGJEABEEEMHIAESWPAJCOIFBZGEKFKCIJCHFHJCCFYGGIAWILATGJCNFDIEIFAKGBJOCGOVKAEZDDGDGIORIBFNLEEPVGTNSCLDGBaGDDKJNFEDAEGBAJKGITEGBGICFGIGKJKCKFCBDJEDAMaMDIMFGJFFCJCBEEMRFADHJIFPFDQAFFEHEKCHGIFIECMJaCCDJBAHMCGDDABFCLHKRLCDODELJABFFBABaHJKQADOCCCFCGECADGCEDJFCFEBGISBBJMBADLLFCFMDDGFDHDGLPWLERIBDDGAEECBBMQCAMCFGABSKBBNGBGSDEMDFAEFFHCDHDEDFAEDDBCHNGJVODKCENJTGGCJIFCPbDDKHGRENBJVPJUIKIWGEEEAWfBFMHFFCDWDCFMAKJRBBHLMAIJCHVLBOHSOEAEHDLFBEHTFJILNKCAJHBAHIHEIQIHLAHMMEPKFHIAEGADEBQGFGKEAGTBFaBNaTMAOOHCJUHAGIFFHIFJFGHRFEHDBKAEFQACJNBQDFFKFHLWEEAFDGDDAIANFALFGHFLIAPGGCDDDOBBMKAECKKBHGACGIDCVFDELQEGTLDDJMRHROIUfFNZJNAFNIMUAQGWBGTQZBJJCFDSBENQCJGIMBGGCMMGDBJIFBJECEFMAGCCIKPNPEHPAKDNZNFXGEJVNDFQOSIaAQHAFGFDBGDHBDHRFCFKECFQIEFJHEDHFLCDEAFMBAJhBGIFHDIBCFECCRIAAFKUATEWMBGNDREDAKIAFEAYKAQHAJGADFDEHFEDBRGCAHJLGDCJJHRKFKQADKFEDLDEDDTOLQCPHMBTKDEGGHSFWZCJmBbBBbGDFXHHECDLFnBtBbHPGVWPIVHPUIEMAEGRBHFOVTXZCHYFCLFRQQTSCGTIDiBBQSGBMNDFIDANINQDMPSHMLUL-BPCHFLnBxBhCjBddhCRBHGGICCDNZrBDAIhBQhBDZXNFCNPDFIFAGFELLLkBIMSCDAQOUWMWDMNULUBcIWWCIGGWAYRkBQwBMODAHRjBbR1BVxBpB7BrCjB9BX1BJrBdhCLF5BFXJZPXbJfBrBUJGnBMDGJMlBKFEIMPEIGDJRFD7BApBULFXDVnBXNCDFFDCJXLAAKXsBfWjBAtBQ_BRrCFLYRWjBmDVkBAIdEBZPXfJjBHLCBDRMfITHjBEtBWZG5BHREGgBFYOgBBmBHYCMKICIJGcoBOGzCgCGODYGaDwBKcBW2BsBGSAgBTcRkBNMDOFCVJJCtBYDarBCnBKjBANJNdLBJAbWFO6BMSiBeQCEXaDWOKEQGcDOTKTWTIJKNEbTXBPNjBCNIZbHbTRRErBHpCSnBiBhBKzBaHgBbYjBoBHANMhB4CASTATPFA5BsBLFbETThBXNdNLAILEHKCOHCJDFGLAHGFOGCEOFGDAbcZGbJNLNAJHDJOfJFAJFCDFFAAFIHAPXPpBpBAJgBlBQOMGiBNYRKHazB2B5BYpBaFIPICAJkCeqCUIGCEaJKHAVcnBGxBHdCRaFWVmBNUBsBI2BLgBC0CgB0CiCkBMUHUPTnBGNSNEPBVOPsBTSVsBdORK7BKNNjBkB5BAFRBzCpBbWJATQLYhBgBfCtBUfGPDFPdLDVJPJjBTCdQPCnCP7BdTBGOPsBJyBRqBCmBHYfsBTSlBQNMQGOUqBSQYBORQREPKfMdQjBGlBDjBWCHRH3BEhCLAHMhB2BjBaFmBrBUDSCeYmBABXpBxBNTFVpB1BKDGPHLCLOVJFHdIJnCjDPDRRtBdRCVUPCPDfZdNbQlBDbKlBTXEbMuI6iCkkDBQHBDDGJIDCPILCRDMBJFCFFSCKbIDBJEFKBIJELFHGDGCFCGKSRMAFJL1BXBNLFPDIJCDGKSDIFLDCDFXLGeLZPGPFFIJGODDGTCDKFDEAFLJCHKDLAILDDCAHVCLIGGFCAEKGTEDHDCPFDDVUBOULGCFEGKRDHOZKLSDBZUNCJUBKICCIJKGeFQMYBkBUGiBWYCGMcBYEGEFKCCKDEHAQKBBFMFEIEDCFLBIDEECVIBIEgBLBIHCQABFCBCGCNHFKCgBdWFLGQBIRKBUm5D8ZYHALVJbDtBZRDLKWYqBSS66D2hBIKMDUEMIENFJfLVCYwhC83CECHAEKeFOMERDHRIFJPEICkB8xDs8BKCRIIBBKKGCJMBFFBFMFJDCBFBFJJKCGEAUymDmnCHQKCLUSBBLKDAHIFNAM23DgtBGQULDHBLFCek1C-wCEDBHECBJGBBDJKNAJMCGIDECEFGASurD8iCJBFECOGAIHOAHRDCUgvC00CDVMLNABIJGCEIDFMGIM4uDmWQIBOSIRjBJBOgzC4tCDJRLLAKMEBOQO-pDyiCBMGBFGKGILAHQwiCo3CEBKKOPLIEHFBTEOklDipCFBDGHBFGeEAPM-7DkgBFFTMWIEHFAIozC4uCBJLNNAM2tCo0CHKWHAJBBNGQg8D0jBLPJMIAGKIBBEEDI2qCu0CbBAIDIKivDs5BKQYEFFVHUuyD2nCDJHECDJEAGGAJEGEMJK-6DqnBICEHFLJEOq2CgxCCJGGDLTAIIEBIk5DwaJJVFeUIg9D4iBBVJABEM28DofHDDEJDAIYCIiyCmyCCNFBLMI6vDm9BGDBXHQIk6DiiBKCCJJHMmxDq-BNHDGCEKACGIsxCyxCAIGBKNIw5DqaLAIOGH","mxB6wBqXTaVQxBKzCyBXXjBXRaXShBMLDPNhBoBHGvCDjBUFNHAVYCOMCDWHAFJLLbEhByBfQbsBfPVhBfRVTbrBBJEHbAPIJMrBsC1BgBHMJAbTxBNLBRKPOBMRWPmBLKhBLbZXFTRLDXODiBVIRQIQDGEGDWEKbQAEDuCQeM6BRoBGIBOPcLyBLOLcfWDIB6BLYbKdeXyBAMbaFyBMK-BCEDyBMEYUUKaeMOWgBYOaCYcmBWGgBUamBmBSQHITSPgBNwBGgCTKEasBoBgBWFSLGCKHQKOCMZGAGKmCYuBYWV2CNeiBKHaBeJYRYDgBVeJoBhBIZATEBAHIBwBaYcQKsBGUQcGqCGGKQKAK5B6CQqBOYWS8BSQMqBOuBaCOKHDKUJJABDGBJFOEAFSBGDBFCBGACMHOMHGFDBGHBHEHAEIGGFBGKAHGECBIFBAGMAAFEFCEDEGBEFDDGACJHGEHFIDFEDFBEACJHNENBOECADGBDDGAEHCABMGFIGLOCGEBBKGBBHCECJCGEDFMGCDAEGIHBKEECDAIFAGIGFKCCBFACHHHEFCIEFDJFBCAMABGEDBKKDJGBKICEKMCMFDGQCAQPKQKCHKEELCKKBCFEEOAIHAGKDIPHJJFIADFMLGEFOEGEDAOECAFIDFSQIGBDJEFAEEACSGHCEOBBEECHMEGTADGDFCaDKHDFKISJSKWBFGGBHGABSGMMDBEPCBIKEEKEHDQMEEICJCIEDIIDQNPHGMOBQULQKSDIEOJIAWfJPLDHJHCCHDEGLFFGLEQEEEHFRjBAADCCFXKNEIebCJNRKCDTEDDGGGGBAQGFAECBFGGAAGJDCSIDSBBDKEBNCNWLBGTICIGDDQSZSEWHMJDBLIGHDDGFMIGBFGICOFLDGBUGFKWPHACBMADFEFIQUDDHKKORMCHFGFBHPJWGGDAIGEDBBGGAWRPHDTOSMJFMEEYDEFBSMIGBODGLHfGRAWQBNMEKUMKAGNeVQUSRAfABGEEPEBAUIOQFAJINSApB1BAPUkBemBIPOLEJJBBJIZVXPJMEIFXTJCNDQCeFCRPLCBQGgBRSEECXBZOCOGHAQGRBWCPEFHaEBBKCHIOAKQAMeMMDCEKEFGACHOEGDdWCGGEEFIIQFKQEFIGCHIMBDEBJLECAHGAIKGRFFBIDJHGAGFDFIFJIABDIEOLHCFHHCKJWDOKAOGEQLLJHCQPPAEJIABFWLGEIHGCLOCWCESDGKCBBHKNFHHADHOCIMGDBFIJODGEBFMBKNCKNMQAGEIFCGNGGGQBSGBHEFDABGDJORJENAEDBFJADDYEBGECEDYLFKCGSECIDDEKqBXCDHHOGDGAGIDWTJDMAQISDEJIDFPKTFBFEDDSBAKGCKNHFUKEDDAFPdCHJAFWKUAOTDJGJBHGJEABEEEMHIAESGDBHTTHBXnDRHFJFX7BIhBBlBM5BTHjCbU_BQNBLLAZFJKHQBAFGBkBlByBrBMTF7BMDKNjBlBLpBsBfYX0BVDHTXlBflCvCFOfBhBETY9CsBdENKVAVTNbFjBPbGXINEjBEHbPnBP5B1BxBPJRNtBFnCQJMBCJGAILAJjBBBHPJRBZQzBPNZJFvBgBHAbTXBHJNDdENIZbHbTRRCrBHpCUnBiBhBItBUFGAQVExBdGNOADHEFNVPHTXzBZNMVI6DwsD-XsBmBEMBKbkBLIFOCGHClBWtBHnBTxBIfJTBOyBCkBDSLSkBSMSXqBFUE2BEUIMaASHiC8B8BPeVUJ6BBMT8BXuBjByB5BCPKJBHMFGJC1BKlBMdEBPhBNDZTVJbZTFRTPEJOzBTJTFbFDJGlBiBoD-doBhBoBlBcCEFGIBBUUQDCEMDBJKRBNOTDJFdStBUPCFGBoBCiBHcJOWGOKQ2BAIX6BESGGwCWgCRgBPmBDOEiCzCUJYRkBnCOpBDPXRbzBZDMZIfIPHtCHCrBTtBQuI6iCo5CBQHBDDGJIDCPILCRDMBJFCFFSCKbIDBJEFKBIJELFHGDGCFCGKSRMAFJL1BXDNJFRDKJCDGKSDIFNDCDDXLGcLXPEPFFKJGODDGTCDKFDEAFLJCHKDLAILFDEAJVELIGGFCAEKGTCDFDCPFDFVWBOULGCFEGKRDHOZKLSDBZUNCJUBKICCIJKGeFQMYBmBUEiBWYCGMcBYEGGFICCKBEJAQKABFMHEIEDCFLBIDEECVIBIEgBLBIHCQABFCBCGCNHFKCgBdWFLGQBIRKB6B05DwXCBLFbjBVPdApBiBVFCUYwBaOUAYfMJMDQEKUBWJSASGHSFWbCHmBbDBZGDFXHwEu3DkdmCwBMNDAGFHBAHVFCFKECFQIEHJBEJHDLADGAHMAAJhBEIFFFGCCHEECRIBBDMUBTEAAQEGMFERDJEDAIICFCAaKAQHAJGBDDDEHFEDBRGCAHJLGDCJJHXQAEQAJODLDEDDTOLQCRFMlBWLMGiBS26DsWEQIKMDUEMIEPFHfLYwhCgtCECHAEKeFOMERDHRIFJPEIAS-qDi4BAMICIHOADLHBBIJDai1C8lCCGEDBHEABHGBBDJINCJQKBECO8mDw8BRgBQBBLKDAHGFOgzC-iCDLRLLAKMEDOQS-uC4pCBVMLNABIJECEIBFOMskDu-BeECJNDHIFBImzC8jCAJLNNAM-7DqVFFTMWGEFFAI-pD43BBOKGIPYuiCqsCGAKKORLIEFNCDBGBHAFEGAQg8D6YLPJMIAGKIBBEEDK0tCopCCCHMWHBLI2qCwpCbAAGDIUuyD68BDHHCCDJEAGGCJCGEMJK61C0lCSOAHGGDNK-6DwcIAEFFLJEK0xConCOACLFBFEI08DuUTDAIYCM-8D8XATJABGIGAIIk6DoXKCCLJFKw1DwVDDIDDFPeIsxC0mCAIGAKN","uNwjB-xBNiBpB2BpBmBfWCiBEIEkBBYSsBOSaMsBGiBiBKBKJKAyBcUaQAsBYYcQKsBGUQcGqCGGKQKAKxBoCHSCISoBciBaKmBKoBTFTGNqBbMAiBSqCKcFsBtCeXAPThBIZabCLyBD0BTKCCIOFWzBwB5BEPDZEJoBZB5BaVSvBKEckB2CaKBMxBMHaDgCE8BacDctBQGMHKXgCjBgBjBEVLbQrBMVKpBlBNPLBJdUfOzBJNEVQlBAbKHFHIHDFSHCHBIJFBHKNAAGLCNLDCBPHEHDDKDLBdcrBIdcTCdWVHAjBRlBNZXZrBVLPbTHf3BhBZblBBdQdGdZjBXxBBNShBTTHbTRRCrBHpCUnBiBhBItBUFGAQFECGDIbWjBoBHANOhB4CAQGAMDMNIIUkBFUESBMHKASLWPQJmBSQMUIYNaGIAaJQEOHWAOHEXCBGIMGoBOW2BeCIVYJiBRCNGFYHCKWAObkBAaJAlCPpBKJAHHtBRfzBvBGtCLnBCxBZZFdbpBNiP2mB0aPNhBoBHGvCDjBUFNNEPUCOMCDWHAFJLLbEhByBfQbsBfPVhBfRVTbrBBJEHbAPIJMrBsC1BgBHMJAbTxBNLBRKPOBMRWPmBLKhBLbZXFTRLDXODiBVIRQIQDGEGDWEKbQAEDuCQeM6BRoBGIBOPcLyBLOLcfWDIB6BLYbKdeXyBAMbaFyBMK-BCEDyBMEYUUKaeMOWgBYOaCYcmBWGgBUOQEMSQiBMKHITSPgBNwBGgCTKEasBoBgBWFSLGCKHQKOCMZOFEVHTfJLdKNBdatBFhBgBhBClBDlBjBNhBDLOdCZIdM1BiBlBMRAXPnBOPJbTXdBNS3BbbBLNbXHdtBEJECEBEXLLBTNbBduBMsBBqBhB0BP2CFiBciBPkBBKJDBAJMLQAKGUFWkBHmBLMDaGEkBBITUTODMJiBNCRDJKPqChB6BEchBMDgCcaHmBOYBSEuBQgBWQCcJyBO8BBFTOJIEKFECGNKDFZNAQFILFGFDFRFBJPDlBJZBLALQVHLVPNDCXIVyBRyBpBaHTThBZNdVRVdFRfXBJEL1BvBFAHShBahBMoD2eQ1B-BXORQCEFGIBBUUQDCEMDBJKRBNOTDJFdStBUPCFGBoBCiBHcJOWGOKQ2BAIX6BESGGwCWgCRgBPmBDOEiCzCUJYRkBnCOpBDPXRbzBZDMZIfIPHtCHCrBT0DygC85CzBPbN5BKpBDFDbjBlBVBCIECIJKGeFQMYBmBUEiBWYCGMIBoBCKIFICCKBEJAQKABFEDIDEIEDCFLBIDEECVIBIEgBLBIHCOCAJEGCNHFKCgBdWFLGMCEFCFfRNCQwxB4gBYGIDSbYNTPFC5BqBO46DsWIYiBCMICRFFdLSurDi4BJDFECOGAIHOADLHBO8mDw8BRgBQBBLKDAHGFM-7DqVFFTMWGEFFAMgqDi4BDEKGIPPDBKOi8D-YNTJMIAGKIBBEUoyD48BGCDHHCCDJEAGGCJCGEIg9D-XBVJABEK46DuYeVBBHCPOI4kDw-BSCCJPBIk6DoXIEEJJJM48D0UJJDEJBCKKD","iVolBielBYFRHCTQFSEIMCDYHBFJNLdGlB2BjBSbwBjBRXlBjBRXVdtBDNGFfARGJQvByC3BkBJOJAfV3BPLBTKPQDOTYPqBLMlBNfbZFTTNDbODaCMZIRSGSEAFGEIDWGMdSBEB2CEOMSQgCTqBGKBQPcN4BLQLejBYFKA-BNcdKfgBX2BBOdcDWCQDSOKkCCED4BMEaWWKegBMSWiBcQcCagBqBYEkBYcoBqBUQJKVUPiBP2BGWDwBRKEcwBsBiBYFULIAKHQKSCMZGBIMqCY0BcYZ-CPiBkBADKDcBgBLaRcFiBXiBJqBlBIbAXEBCHGB2BcceQKwBIWQgBIwCEGMSKCKJQtBgCHSCKUsBMSUScMqBKqBXDVENuBfMAmBUyCKUAKFOTiBhCgBbBPTlBALIPcdCNwBDgCXKCCKGBEMF0BIaSUOciBYMYKEWCqBJiBVCDiBHcNORWNgBzBPFFJELcJELCpBGdDLYlCOXnBHPPPfMbARlDbdlBJFHTMR0BTMVEVYNgBFWLyBvCEhBHJGBAFQAIJIAHMQAITIEIHKGcLsBAYROD6BKiBPgBVCNJrBYpBZGxBJdJfRPOCKHCFJhBTxBFzBGlBTlBJhBddUxBApBWVddZNAjBOLAGNZJFNGBAHMPFDBHZHVRbFPJLbAXGbBVFTJNkCfiCF8BbAHrB9BNfANUlBXVJdVRDPNbEHcHOLYrBCbrBR1CjC7CfhBD7BQvBHVCnBQZYbGBUKgBF0Bf2BCQNOZIDK1BuBTcXS3BM7C4BZbfZFAJUJKZSjBQPFBHLFlBsBJGmGioByiCJKJCvBlBfBjBPPPTxBCZDlBFJBjBkBZsBnBqB1BWJ2BKWDQJUhBCLXLbDfdvBPZrBL_BAdNlBMGcJqBOaBUE0BQiBYSCeJ2BOiBCgBDFXQJIEKFGCENMFFbPASFIL6BNaCMOYG4ByBMBKEOFOgCQY6BgBCKVaJmBVCNGFaJEMWCORUNWBSCIJCrCRtBOLBSKDKnBEPOXMzBOIQBOfiBTRTENJZYjBWHgBlBiBbgBbWPYsD8gBS5BkCZQTSCEFGIBBWYSDCEMDBLMTBPQTDJHhBUxBYRCFGBsBEkBJgBJQYGQKS6BAKXgCCUIG2CYoCTiBRoBFSEgBvBSNUdWJaVmBtCQtBFRZRd5BfDQbGjBKPJ1CJCvBVUs1Dq8BLDFECQGAIHOCEDFLJBOuwDohCTiBSBBNKDAHIFM6zDs8BFEMGIRRDBMQ28DuhCKBDJREAGICLCIEIkuDujCUCCJPB","wwBqJ0jCJKPfLECGFGHCRLJSHDDNHIBUNKvBRLPdNDFDEBFDGDNDMFNBOHABCJFpBgBOiBJWAgBFQeiBOGgBYOkBCeWEMWFaAgBDcCgBRGBQSyBFEJFFsBLUFiBSGkBAUKMDOENrBEDIECHIBEGOEAHMDDpBMEMBMUOGCOBoBPoBcqBmBcE4BQyBRCTQdNFaLMFaJODiBfAVFPQNWCaHKSYFSaQQAUMYDgBcUFQRSDyBcKOkB7BEEMFAJFJUPWMCGGAU2ByBF0BQQPQAQIMASaSRElBKfIDiBAYJKCYSMKSiBPGFSXWJYNCEOFAHUaMCIJOEKDMIEKBIGEsBKIWBEMHWPSVE5BLXMFMVQTFTbFDMgCWgBEaMeHsBOESQaMiBBUGcCOiBBkBKSIE2BUGBIZsBIIFAhBMHGCENOPTpBa1BuBAMHiBaaLCJHPKRARKDSEQZCNT7BZpBBHaDIbebALgBfQJSBUJQACLJVAJKRYZFhBGAQLMbUGMQMISFYCoBXWBwBnBSCgBOEHQDgBMCHX1BQHKPgBDwBoBYGSPQAkBRQUKaBeGIEHBdILgBHUGOKGgBQgBNxBENIFBVSLMBMJQEIFBXINEbIHMCaYAJILLFDVMNDLFDCLLPAFCFaDGLhCpCEJMJMEKFajBCLzB5BLfERV_BLTNLAXLpBANLXANJfCnCTnCCrBXvBEfFXAdLbFlCRjBH1BOnBJrBIhBAdMNANSbERORKlBcbKpBBTWVGNOJMVGLEdKTDpBAlCLfCJBR3BHDDMBlBFDCCIDGDPGBnBPfF9BGjBDFICQPEBKYcGSGAAHGGIWDCJWZKAGMSHQZDFVEJIBAFPNJAMJNCTQCKGGBCJPHGAKLEHWRCJFFIAFLEHDJMNCNWBaFAJNHMDBAJFMfAGNKEDHKGEFLbKVNFBEBDkBNRCZMpBmBGECFGDFIMMLQFEFFILLAELrBeLBbmBFGGJjBcLALFKKAMEAKKRHHGJBFKBFJGGSHMAiBFSHFjBMHIINXEJFJdVNFJERMFCP6BJHfBACBVVBNPFhCFTNHCmBoBBeEDGALICADGGCFEAYDANyBEGMCIIEBDGKOHQIOHENoBEsBFXJLTKGGAIHHBHSNFJHBBJhBEEHVJXmBPMbINQhBcDUWoBKeFCEYPDPNDIIAREJLnBXAKFDPMEFBJMAEEAHPDJHDNTNJFHCDWHEJBGKDBAOIGOiBKIODIFKSFGGKBQDIRCBKJALLVFRNANHJDCFRHHBKLAAHNHCHLJMDFJKDLFMHJNGFAHDDALFFAHFDKBADIABDKJAXIMCBBRFDCHDLPNBHHCLNLBOADHKAFDCFDELJLBMDOIJJPABBICEFKCVNGARTEDDDIBHJBHPFWEWMHIKUQSAFEEDFCDCGAFMUMHFKUGHAEMOFeekBQUEsBccImBFiBNYPelBMhBBJJFERFFCZHDFJHGFJEBPRFRDAEONDflBFAKKNHBJJJLXxBtBAFhBXHAEIDCBDFCCDTNfFDOHIPCDMGNWJJDIFJAQNHDNEHIOPNEGFLFLGDBOFBHJDFEEHBDEAEHBKaOKFEHVLNVFCEQHHFCAQLDJIGHBHbLJWHBFMJELEHNLCFMHGAWRGBsBPCCuBSqBEgBJSbUNsBBwCJuBEgBJmBCwBDiBR0BVBAiBTOHOfmCDYEoBBGJAR6BHmBMaN4BMMAOQKHKXPK2DsvCWMKMXMJViB6sB20DHVZPjCADyCOSEQQQCYcyBhBgBAOyBuBoBGOzCyB5CbtBaooBknBQccFSNITKJBQGPHLjBZNCNKJQuBy0BugBHIBMFAQKPBCIGACMWUEBJFUCIGCKOCEFGCKFAJHPlBRDFK6cMUBQDBFjBIQ6co2BMCADFDFHHBHCKEMsWi0BIFDPJCBEIKMoa-DIDLBLJJGSCKkdi2BBPNAKICIGk1BskBYSFLIwsB2oBLBNOOJI8gBmvBAHHDBEIiXukBHCBCOGI8WszBBEEEKB","y1B-Ik-BHMTRLSLfLCAGDEJCNNLSHFALHADUFIEKBMVGPSRETuCVONSGoBIGESRwCBeUQIMWISwBSOQAIUMKFyBRmBWqBgBgBB2BKwBRARObPJWLKHaLMFgBdBTJROPSAcHIOYHS4BgBYAaeUDSPQAsBgBKOoBzBCEMFBRUNUOAGGAO2BwBAuBWUNOAOMKASaI0BWMcFMQSMGMLMEKFMSCGIAsBIIUAEEAITeHGTA1BRXKHKVMRFVhBGgCSeAcKeLqBMEQSWMiBESIaEKkBFgBIU6BeGBKVkBKMDEfMFGCGNONPpBgBxBqBGMFeecJCJFPKNCTMBQISXENP7BTpBAJaAKZeXCJiBbQH2BFCJHVCJKPaVBhBWJOXUISYqBCqBRUC0BjBQEeUG0BmBgCIJGAUSSISNWHOCYKYASiBSMaGWYeaMEOAKKShBDbgBGSRYKKwBSOOCOIWBWNKLkBNERTlBQLEpBSbDVdrCLHPGPBNZPPPLJCKLJHBTOLDNFBELJPCFCFaAGL1BtCEJMHQEMHadMlBOPKBSOSBOCKFIRMHIAKEOJQECBKIWGQFCDUYcOKMWKQDGCCXKXOFIRKFBfGHOFFdVTARIDBFENOTBDCFJVKEGBFJDBGHDLEBSOUEkBJMASMSAehBETFbIGEFEEIBEKEDGGBFQIGFAEIBEEKFKCCGQFCGeHGGAFOYqBmBmBcYauBaKhBJCEHHLICINDXQVDZGFJTpBjBJbRDXRNbCbTfODA9BSTAdOZBLNZWlBqBKEHGAMMQIUJCQEFQIChBQHGNRdHhBATZhBVDNLdHXRZETQNBDSRFTGNDPQTARVPpBXZVENHHCnBhBHBXXbPPGFSRJbtBMRDlBGJAhBEPLdVCfMTDhBHJTFDSFICADKAAHYQOLNQGIOCKFBDGBDDKFLRLIxB_BFBHEffNGNJTZHRNBJLRHHHAF5BNBDKAhBJFCCGDGBPGBlBTbHrCBLHLEBSPEBKUcCQGEAHGEGYFCLSXIBEKSJQXHDTGJIAAFNPHBMHNAVOAKGGBCHPHEAKNCHUTAHFFGADTDLKLCPSDYFAHNJKBBAJHMdDILIEBJIIGDJdMTLDBCBDmBJRAZItBgBGECFGBFIKMNOFCDFIJLBGJtBYJDhBiBFEIHlBWLAJJIMAMCAKKPJJGHDHKBFHECSHKDgBHSHHjBKHGKLXAHHFbXTCRKJGAEN4BDFfCBRVANXNzBFRPHAgBsBFaEBECLEECDGEAHEAWDATuBCGWMDEIQJOIMHERmBDqBBXHLTGEIAGFHBHUJFLFBBJfAEFRLdiBNIdENQjBUFWQoBGcFCAWNDLPFIIARCHLjBbAKFDPIEDAJMAEGAHNFJHBNRPHFHAFUJEHDEKDAAMIGIiBIIOAIFIUFEEKBOFIRADIHCJNTJPNANDJDCDRHJBKLAAJJHAHHJMBDJIDJFMFHPIDAHDDCLFFCHFDKACFGEADKJCXGOEBARFDEHDLNNAHHAJNLDOCBHICDFCDDCJJLDMBMKHLPBMDIETRICPVEBBDIBHRNHUGUOHIGSMUCFEEDFCDCGADKUKHDKQIHACKQDYiBgBSUGmBgBaKkBAiBJYNiBfQfAJJFGPFFGXHFDJHEDJEBLRFRBACOLFZnBFAIKNHALHHHZpBvBAFdZFBCGDEAFHCCDPNdJFOHGNAFKGLWHHDIDJBQLFDNCHGONLCGDLHNGOHBHNBCJGAEFBKWOKDEHPJPbBUJJFMCGLFHGGFBHZPLUHBFMJCJCHNJAPSDUPEHoBPCDqBMsBAeJQdSRmBLsCNsBBgBNiBBuBHgBTmBAeUuCDiBJeMoDLQDgBM-BDCXXfHXIFUZVhBKNLJAIKAO6B2kBoxDFXXR_BFLuCOiBMSAYWyBhBcBOtBLPVNFNCtBWRWZGYuCMiCKWQFiBb-DnBC3BkBKYtC4BvCXvBa4oBumBMeaDUJKTKHBQGPFLfbNANIJOuBq1BwhBHGDKDAMMPDCIGAAMSWEBFHSEGIAKOEEFGEKFCJFNhBVBHW8jC2rBGDKSQIGDEFHPVAEGHHNAQgc0zBMCABFFBHJDHEKEMmW6wBGDAPJABEGKOmjBIMBIABFhBECEMDM6fqDIBLBJLJEQEKscwzBAPNBIKCGI0sBuoBLDPMQHI2gBqtBCHHDAEI6YoiBFHJACEIg2B8lBDJPHMI","6lC6QqwBTFFeXKbiBf0BFwBDEJBb0BNiBEeJOLgBIODOMKDIFCRRBIJIJhBLCDKJALNNQFHALHAFUHIGKDMVERQRCduCVKNSCoBGIESZwCDeSQGOUKQyBOQQAGWMKJ0BViBSuBciBF2BGyBRBTMZTJYNIJYLMJgB1BNdaBcJIMYJSWUOEWQSAYgBUBSNSAoBmBIOsBxBEGMFBRKHMDSQO-BboBAKIUMQSOMoBSaEaNyBGECMKCDGGECIWAIGEBC4BOiBAaIgBPoBMGOUUQiBEQMaGIkBHiBGU0BiBIAOViBOMBGhBODGCGLQLLrBiBvBqBKODagBcHEJFPMNERMBQIUVENJ7BPtBAHaCMXgBVELkBXQFSCUFQEEJFXCJMPcRAhBGCSJQXSKQaqBGsBNUEwBbOAkBYC2BiBkCIJGCSUSISJYFOCYOYCOkBSMaISceaMIOAIKUfAbOIQCURSIIMEqBSQOEMKSAcLKLoBLEPRnBSJIpBMLKTb_CJJREPDLbNPNNLCMLJHATQLDNDBENHPAFEFaCIJvBzCEHOHKGKBgBdUpBQLKBSQSBOGKFKRMFIAKGQJOGEBIKWGSDCDSaaSKMWMQBGCEXMXODKPKFBVKRSFOGGDEJQDKKUCQQMBMQWMIQSAWKUnBEdKJUAWTODQEuBiBEK0B0BGMgBOIDKVMDUDUGqBAexBMFGJKAQNGjBYEODWMIBMHIXKJMFKTaNMEYQKBSEYVICMBIHiBiBMAqBYMDOACPIFIHUFiBMgBagBHUIG5BU5BONQCD9BIhBBNPRDPEjBlClCnBNRNDHDXJRAVSVEnBIPSbcNMdQNCPQLEHODCPjBZBPEPRjBVLRPNRAJJAHdQtCpB1ELPRLfFHRXLLEHBHPJFHATjBBLNFTfBJGXFTHKJAtBtBPIXRTBNEbfTAtBhBHHDZNXfTAVJJZJImCTHBKDCTNNnBRFTRPCJFBNTBKSvBnCDVXNPlBHHZLDHVBZLbGLGHYHACKGEEFKBMKBMNKdPPKHMSgBgBISKDDMEGNCOKDEQMEHDEDGGAQCFIAEFDBKBAITKRDJNJBTECMFLZGhBJBHGDAHFHCDLJDRGFBRCNLVEHPJEFHHJDHIQWKwBPYVUCQJcWQYmBSQEQNqBEIAmBWeCcKIKJUEMFAFKNUDSGMAKKeCSoBGBEMMKPMDKKoBKACFIEBGSFEEAHIEFEGCKJAGKCLANKFBTKDHbJEPFFBbHDBZfRJVPGzBiBDKGUBOUWKUEcXyBGeLWROAKTIDOEBCWNKFCHHLBtBKTDhBLFVHDSDKCADKAAFWSQLBGNKGIOCMDDDGABFIBDBGAEDAEIDHVJFEDGGEDGCIRBFDAIFADEEJNOFDNERMDELEEDLEFBJJZKfEEADFLfPNNHXCNHLGDJTCVLTCNJJIRFTAZLNBNVLNRMbBPEHCnBNpBEBZHFECFPD9BOGJNEHeECHsDBATgBTOHcEECJECHWEMQJIICmBDUGIADEIFODCBJDGEuBGEFJGBAFgBSKACFAYWiBKGSHHIGCDcJeGENQHXPDJLPJHHCF5BTBDKAhBNDCAGDGAPGBjBVbL9BHfJHGBQPADKSeASGCCHEGEYFCNSZEBGISJOXHBVGJIACFNPHBOHNAXKAMGGDAFPHEBKLCLSTBHHFGCDTDLINARSFYFBFNLKBLHKdHKLIGBHIIGFFbOTLFBCBDmBFRBZGxBcEEEFGBFIIONMFCDHKHLBGJvBSJDjBeHEIHnBUJBJJGMBMEAIMPLJEHDHKBHHEASJKFgBLQDHlBGHGKLXAHJBbTTDJKPMDGN4BCDfEBPXANLJ7BRPRHAauBHcEBEALGEAFGGCHCDWDAXsBCGUODEGQJOEOHCVkBFqBAXFNVGEIBGFJAFUJBJHFAHhBDGFRNfgBPIdANOnBSFUMqBCeFCBWNHJPFIGARCFNfdBIFDPIGDAJKAEGCHNFJJANPRHFHAHSJCHDEMDBBMGIGiBIKOAIDGUHCEMDOFGPAFIHAHPTJNPCNDJDABRHJBKLBAHJJEHJLMABLKBJFMFFPIDAHDDELDFCJFDKACDIEBDKJGVEOEBCRFDGHDNLNCHJBHNJDMCAHICDFCDDCHLLDMAMKHLPBMDIEPTGENXGDDDIADRNJUISQJGEUMUCDCEBFCDCGADIUMFFKQIHAAMQDWkBeWSIkBkBYMkBCkBFYLmBbSdAJHHIPFFIXFFDLHEDJGBLTBRDACOLHVpBFAGKLJCJHJFZjB1BAFZbHBCGDCADFACBPPbNHOHEPAFKILWFHFIBHBSLFDNAJGQLNAIDJHNEMFAHHFFCCJGAGFDKUSMDEHPLLbDUHLHKCILHHGGFAHXRPUFDHKJCLCFPJARQDURCLoBPAHqBIuBDeLOdQVmBTqCRqBDgBRiBHuBJe6BwiB6xDBVVV_BLTuCMiBMUBYS0BlBaBMtBPNVLHNAvBSTUbEUwCGkCIYSFiBXiEbG3BkBOcrCgCrCTzBautBinBKgBaBUHMTMFDOINDLdfNBNILOuBo6BujBDKDAMOPFCIEAAMQYEBFHSGGIBMOEEFGEMDCJFPfXAHRXiBkmCkYNGNMIQBWGCDDEFEGIBYROMFRJLBKJAEVMotCwZNiBEIaHOZFDM8uC6YEFFPRPHeMIWqoC6uBKSQKIDCFFPVBGGJJNEGEOypC6YBKGGQIDXIAPDOqlC8DMIKDCFTFDEDBQufkzBKECDFFBHJDHCKGM8Z4vBIDAPJBDGGKO-rBGMAKABFhBAAEMBOwqCiXFOCEEJAEKDELMwoBgDLFHLJEQEEKK4fgzBCPLBGKCGIskComBCNFADOK0sC0SEIFBOIAJI6rCmYCFRCGGIkxBupBLFPMQFI4kBotBCHHFAII6dihBFADAOKIsaovBEGIAJHImjC4iBHRBLCWI66B4nBDLNHMK","kzC6Z6dVCDPJATOFSRCNoBPBLsBEsBHgBLOfMZkBXqCXqBFgBVgBJuBLebkBDcE0CJgBPeFqDNOLgBCiCDARbJFVHXENeROTgBJERFXQXdNBPSZEfVJAPSDOE1BNIHBhBsCXKRUAkBGICSLYVgCDWIKERWHIOBGKBIEEYYYKuBeBOSODMKMCEJcIUMSYGgBBSHQFDJYbgBIsBkBGUOOEKMGMHoBVKbDXTAGTDPKNATOLUZGFgBEBiBWSREUHgBlBmBHBAKXUjBKFQTBBiBmBqBGQwBvBCGMDATKHMBSSKgCfmBAKGWMQQOKqBOcCaPyBEEEMICDIGCCKUCKGEBB6BMiBBcEgBRoBMIMSUSgBKQMaIEmBJgBGUyBoBIAOVgBSOBIfODGEINQJJtBmBrBqBMODYkBeFCHDRONERMAQKWVELD_BNtBAHaCOViBTEJmBVSFQEWDOEGJDXELmBdMCWLMOWyBGWOUMsBGmBF2BHUAaYkBCKMMYqBIcOSQEILDFGJKAEHWa0BWUVaLOBSEIDGTDdMJ4BKODSIkBdMAiBPeGINARYdCdMKQEWPQIIOAqBSSOEMMWAaJKLoBFGRNpBSHMpBWZAVTxCJJPCRDHdNRNNLAMJHJCTQJBNFDGLHRCFEFaGILpB3CGHOFKGKBkBZWnBSNKCQQSAOGMDKRMFKAKIQHOGEBGMYIQBEDOcaSIOWOSBGEGXOXOBKPMFAVKPUFMIIDEJQBKKUEQQMAMSUOIQQCWMYnBGdMJSCaROBQEsBmBCMyB4BGMeQIDOTMDUBUGsBGgBvBOFGJKASLKhBWEOBYOGBOHKVMLMDMRaNOGWSMBQGaVIEMAIJiBmBMAoBeODOCEPGFKHUDkBQecaHMCaSKcUScoBwBUsBPKjBOPGTFnBERAdGPhBjBdVJZXERLHZIfPbDPIlBjCrClBPRPDHBXHPATUZMtBWXYOaEuBWQSoBccKsBKGNULEHQLIdATKAEDOCIPgBFMLSBGJOFOhBAJSXOBgBUSGBPVbERAPP_BNZAHQjBVZHfUEJ_BdpBDnBNnBThBLrBhBxBLCHDBETRdRBCNFCHGDHfGJR7BEFIBIVE3DlBnCAhBxBZBKGCGSFQZNTCfVHElBJRVhBRJClBRHCROnBZNFJGjBjBtB7BAFMNFREFCbNlBbPjBlBlBLNCRNZDTPRbHKHBlBvB1B3BZRFBFEZVXtBHOGDECJKEIFECIFKbECKYDBMFFFEICFOGMFBBGGAEIHCJHDCFDEDHBEKFCAKeBDIKGIDIGHCEKDHFIELHEHFJIMINBEIWBOQODCENCSQGABJECBgBZQHKIQcKKOHJfNFLBBGNSdBHJAdUAMLEHDjBYrBMnBUAIGBHWKECGHGMCDEMEEIAaKKBKGGQIiBAIKBKMEMOIFOCQUCODGCKBQIMFCMEgB2BBSTIOWJCLFElBHnBLLCKHDBIEgBHISkBVjBGXNTCNJRWVDLERRFhBSPBFJXLEHCGBFdFXNpBKJWHAAMGEGHIAMMBKPKdRPIJMQiBSIOCQKBBKEILAMMBEQKEFDGACUCFIAEDDDGCCFCKVKRFHNJDTCAODNbEfLBJGBCHFHCFJJDRGFEjBJREHLNBCCJPJHKOWGwBRYZSCSLaUSUoBSSCQPqBEKDkBUiBBYEKGCMHSEOFADMNUBSIMBKMeGOqBGBEMMMRKDKGqBKBCDIEBGSDEEAHIEFEGCKHAEKELAPIFBFGHBFEBHdNINFHAbJDCZdTHXRE3BgBDKCUBOUWIWAebuBEgBNWTMAKTIFMEBAYNKHAHJJBvBITHfNFVFDSDIEAFMCCFUUQJBEPKGIOEMDBDGABFIADDGCEFAGIDFXJFEDGGEDGEKPAFFBKDBFGEJNODBPGRMBGLEEDNEDALJZOfEECBHNdTLNHXGNHLEDHVEVJTENJLMRFTCZJPBNTNNTQZBREFInBLtBEAZJFECFNF_BKGJNCJeCCPuDDBVgBVOJaCGGLCCJWEMQHIKBkBFWGICDCIFOFCAJDGBuBGGDLGBAFYMIIICEFBaSiBKIUFJGICFcNeEGNOFXPFHNPJFJAF3BXBFKCfPFAAIFGCPIBhBZbN9BLfNHEDSPBDKOgBASEEEHEGCYFAPSZCBGGUNMVJAVIJICAFJRHDOFNAZIAMEGBAFRHEBMNBNSRBHHFEADTFLILBVQHYFBDPNKALHKdJKJIGAJGIGDDdQRJHDEBFoBDRBbExBYEEEDGBHGIQPMFADHMHLDGHxBQJFlBcHCIFnBQLDHJEOBKCAIONLJCJDHIAFJCASJKLgBLQDJlBEHEKJXDFHAdRTDLKNODGN4BIEhBDAEBNZCNLL7BVNTHAWyBJaGBECNECCDEECHCDWFAZsBAEUQDEEQLMEQHCZiBJqBCXDNVECIBGDJAFWJDJFFAHfHGDRPhBePGdAPMpBOHUIsBAcFCDWNFHRFGGCRAFNdhBBIFDPGEDCJKCEGCHNHFJANNTHFHBJSJEHFCMBBDMGICkBIKOCIFEWFCCMFOFGPBFIJBFPRLNPCNBLDAARHJDIJBCHJLEFHLMBBJKBJHMDDRIBCHDDGLFHEHFFKCCDIEADKHIXCQEBERFDGHBNJPCHJBFPLDOEAHICDFEDFCHNJDMAKKFLPDOBGEPTICLXGBDDIABTNJUKQQJGEUIWEFCGBHCBAGCDGUMDHIQKHAAMQBSkBcaUKgBmBYOiBGmBDaHmBbWbCJHHIPDHKVFHBJJCBJEBHVBPDBAOJHTtBFAIMLJCLFJFbd3BAFXfFBAIDAADFACBNRZPJMJGNBFIIJWDFFIDHBSJFFNAJGSLNAIDJJNEBBOBAHHFDACJGCEHBKSUMBEHPRFXFABSHLHKCGJFJEGFAHVTLQDCFB6BucsyDBXTV_BTXuCIkBMWFWQ4BnBWBMrBTNXLHNAxBMTUbCOyCCmCGYSDkBVkERK3BkBQiBpCkCnCPzBaktB2nBGgBaCWHORMFFOKLDNZhBNDPGNOuBs6BilBFKDBKONFAIECAKOaEAFJSIGIDMOGEFIEKBELDPdbBFPZiB8mC0aPOGQDWICDDCFGIGBcROOFTHLDKJAGVJDMuuCwcRgBCIcFQXFFMkwC8bGDFRPRLgBMIYunC4xBIBGSQMIDBFEADPVFEIHJNAM-qCsbFEDKWQBXIAMg2CihBASGeGJHVELa6vCqSDOGGEDIMDPIBLHEBBHFGEIFEOqoC-FMKKDEFVFDEBDMipCwBMAGDCFNDHESw0C8SKDDJJIDBGIJEEESBQge4yBMGADDFBJHDJAKIQ2Y-uBIBCLAEALJADEGMOivBIMAKCAHjBBAEMAO6rC6ZFSCAELBGMDEJK2yCwWBBEFNBHKMs0CyUAHGAAFLAAMMirB4CKBLDHLJCQIKse0yBCNLDGKAII2zCqUEKIBAJIwwCyQADRADEIqkC2oBCPDCDMI8zC2THFHIMAKsuCwVEGFAMICJI6xCsWFGKECFI4sCibKAEDTBI0wBsqBLFRKSFI6jBotBCHFFBEI-dsgBHBBCMKIsjCilBDTBLAWIy6BupBDLNJKMKwzC0UJEDGMCHD","s5Cyb6RJBANFBPIHMNBRaJDPcFiBJWLGXEZWdyBXYJWTUfyBZWHUL8BboBXsCLINWJuBPdNHPBPSNITUHALFRGLZJBNIRAXXTUOlBRAjByBRCPMFaAUhB0BJUEIEJSBAOMGBQMWAiBWGGOKAOMEFSKMMIWFkBHKDDJQXON-CLDVAPILMNBHCFWWUOJAQFQTSPIDBDGRKZCHKLDHYWwBoBZAEKACNIDKAIQDwBbWBIGeKOAeGYDUTgBEMGEDECKWKJqBEcHqBTaYoBWMYWBcLWAQemBSNUUKAKVOCULAhBgBZcQKAMcUCERMHENSMYTG3CSIMPcHEFeJMAkBMMfgBPGESFO2BIiCBcXmCkB4DKEIFBDGFMDKWiBYQLUDWIGBINCVKFmBSKAMIeNiBDUIIHCNWPGVUOQHMKCKFgBKQQQQESBKHeCGJDhBQBOdUNCPA9BFJXFHnBHLHBKDDJENODBNGHARCDSIIFPlCQHOGeLWZOFICIQWKeNMIMDeaQAGWUeMOQGWfMASJERKJQAIIKHMCGIMGKQICGOMOCMaSYZKTIDOEWHKAKGakBckCUQUNKAOAsBUgBbKBGFICOFMXcIOOGCKDMNSHOJUFWYUIWJQEGDSgBKCYcUEGJGDYBWQSacCQSEWMQOiBgBWUAQDMXMHINCbKhBILjBzBDTRBJLBTKVHjBMXjBjCZRLVErBUPQdSNgCuBkBqBwBcIyBSiBIoBPGJQEQDWGQMAEUWQuBTOXaDGLOBQTEVPRDXJRGFALHZGjBLhCMDSVAFSNMAecGNgBGUJMAMWOB4BiBeKKSSMIQEWHYEiBKmBKIOAIEIJKCSLCDKDECAHJBCNFAEPCDIEchBKWgBGENOJAtBOCQMSDEFCPUJCnBNlBBVWMSDcNgBKIHICaUmBUBJNfDjBQZWASMQ2BOMCfDHOZF5BX3BCrBDLILJdNRHXCJWfCNDnBNlBUNMKQCKWyBoBOEIWMCEGMASYGAOMQCDMceOBQPOGKcSGWcIcMMMCSQSiBEZWHKHANIAGNAPGLHVPRVJDTVbFZRNJVVJLXFXRJHJGhBUFCTHNVHTfRLDbRnBIVKEObMIOHUMcHwBEWUYCSSaKHjBSVHTHtBbbdpBHRBZrBzCXjBdbFKxBfPAHLPFPCfTEaHEOuBfBHQdL1EhGNddhBPjBdnBJXAXENSIDPfbNHDGSeBKDCPJEKNCHFHIAFJDHATJDEDBCNGBZHOKAInBPNCFFCBoBCELDEALFCAFLDLKVCIJBDQFBFXODHGPIDDFJABIDJJCFGDHFIFHTKAEGIDBAGGEEGNJBGDDEDHDCMFFEGDIDHHABEHHCGHDLCAMFBIIDGFFBGGEBEKEDCCEEBQKDEGEEOREOANGOCPGHBLOHCMiByBiCIUFECWewBIqBKUYqBoCuCAkBIWHKAKawBNAPJHILB5B_BjBHfVFIVADEHBAKIGBGGABQLKEKHQMQLUEKTEDEESJCKcJMEkBRALIKqBFMbdLfjBtBNFNVRhCCVvC5EPJNCJFZvBVVDjBV5BhBvEV5BL7BFJJAJKENHIVISTALKDHBFHHENHFGBDDCDKHAP2BEIFCEKIEASSAMETBFEDFHKbEIKMEKMGMDOBAAVHBADHCAFHEAFLOEEJEGGHCBGBJDOFECHDDJIBIDBIRHBJAFGHBECDGDDNCIEJGBHFCEEFACOGHEGCFEEIFfYLCBIHADEBDRKEEHECEJDJIGBCCJGCGLQTDBIUCDIDFFCGEFIAKBBDEGGVNCGFKWEDEQKDAAIBFFEGHHCDFHEGIHDAGQEIMKACELBKQIFHYbMAMUMEODJTNBLabAFXCJEBKPDbMjBAfIBGEAJOIIHEICBEIKBiBMQaEAQMQSCISJgBCKBAGGOsBFMPCISHAHFKZAfFHAGDDDEBYHEGeHbIRFREHDNULEZJDbIJFDFNNEDAEADTJPPfALQDDDKEEMDGKDKLCRRNEHGEagBaBDGEIFBKKABMGEDDGABQCDGCCFIABGRCLFBLHDNBDIAHTBTPAFEAEHHRCNOXBTEDHJEFDFFFHEGUDkBnBWBMNSMQGgBKQBMTcHgBIcFUEIMDMGKBMLQEUKEKWICgBEAIUNEFIDeKBGGDCQECDGCFEECKDBCIErBCAFRPIHDFGTFFGRRTBRNArBMFGFaKUCQDUdeDYLOPEDGPCFIEADSJEHBLJhBDNHTPARDDOCGEADGCEDKSODNIKMKBADKBBBMCARDHMGKLBFIAADCEDLMBIVIAIHCEEVATQTCCBJXhBBRGJBJEBBPINDREJDJMJBPIRDXLNFPQPCLSfEhBPLFCCDJFtBDGHJANUduCXQTGLSCEGDJOAIMBEGPqBEKFKDAAHBEJgBCGAHGFSUGEEFFSGeGGQAHCEEXmBCELIBTHFNVBLhBZBDICTPLGGJEATZPNpBTTNHCDKLBDGEaDMCCEDCGDQRKTBASLINLEPOHJRKBHDTCAOBNHCDGHBNKLDDHFCCBNHRARIJQDBALLECJHGTLKFEGCFEGEBEVOJJJeELDVBnBICEEBEAFCCMLGFAAFIDFDGFlBCFFfOfCJLAKDGCCEKHLNDHECDHADMHGNWJIBFjBDKFPFBHETHZKJKAGHoBOIXDVCJFJjBZHPFBImBNSGACCJADEECFAHQDBZcKSDCAMJIAKFAXUNeEbPBAGBEBHCDQBBTTJEDHNdQNCTFNGdEJMH2BDAFQHHDNFEECLDPnBDGBDLAGHIIEFHFBTFPJHJKJDHQEGFaEIQCAQFAHSbCBNPZEJBHCNBHDGHDEFFXKCAHGADHKAANIFGVBFMEUVCMGNDDINBRFDBLFFIGAFGCCFDAJPICGKBJJFOEHPECDREFGCANFJUaHCBQCQIDAQIBFGIIDABIKCGcaiBQgBOQYKaEUDgBLUPEHDFSfDNFAAHEAAdDKHHDjBDACIFJEHAbJxBJbFBDGHVNPJIFCJDHGIHSCDFGAFDODLFHCOFHBGBFHJAABKACFHFMHDGISODHPARDADKDJHMFHFCGHLRNKDDwBkPgvCATJNnBXbyBEuBFQCqBdKDIbVFTFHtBBRMTDJiEqBH-CIOlBWSkBvB6BnBDpBWqnBucAQUGQBWLFIIHCJNbHFXKgBwxBwcRIGMJHEkBEABFKIEGDIIGEBEEIAETPZcw8BqXXGAMHQGCAFEGEBYFGMDZDIFBIPO2tCoJBOFABEKiBGPODKmhC-ZRUAGWAQNQ2iC4ZANHPNQBECCABGIMuuC-IMeGBGHHPHHUs4B-nBCQKKGACRNFAGBJLBEGK8jDsMCFJBJQCEW-sCiQDHCFGIBHHBBIFDDGFBCGM4-ByYBMKKCRGCJFMosCuNPQBGMFBGIFYqkCiTDFFIEIEDEMANEAFHEAAFFCI6jD6MHMQBCJM6lCweDeBGIFBPEHOwnCiUIABHLCCGFCOEM-a2hBANDDFBEIAIGohCyIIOMFI4X8dIBELJAI2iCyFQEAHNAKstBuBJRHAKIAIIulCsWEFJBHEO2_B2XBGACGHBEKBEFIowBAQKICADIuoCiOHEEGIDI63BygBDAFKGCIymCiVIGCHJAI2mCsUHEACOAIysC6OAFHGAEIgbwhBGJHDCIG8mCmVMFHBI6kCkWFEIECD","-8Cue6MTACLFBNEJKJDTWJFRWJeNSJEVAZQnCsCTQhBoBZOdmCfgBfgCLGNQPqBJdJJNDPONETQPHREDZHDNGPBPZVQSfNBnBmBPANILqBxB6BCIGJQABOIGDQIUFgBSGCOKCKOEFOMIMEUJgBrBaZyCJFTBNELIRBJSQWOFBOHMTORCDGPGXBHIJFJUMuBmBPAEIAELIBICGOLqBZQBGAcGODcAWDQVcGQDCAKSMNkBBYLmBTUGIHKGCHCDDAGKMGLKUOISYFYLSBOUoBQJOUICMRMESJGdgBRUSICIcQEGRMDGJOMWNStCOIML4BLMAeQOZcJGEQBGyBB8BFad6BOyDIGMNMBGUacQHSBYKILETKBwBecHeCSKKRWLIROQQFIKCKJcUgBMGQAKDaGGJCdOAQXSJGNI3BDHTJBjBDNHAKDBHENMBKhBCDQKGDDhCQDMIaHYRODGCGQSMaHKKMBWcOACWOcKQMGYXKCSHGNKHMCGIMDKCUeGEEOKOAMUSYRMPIDMGUFKEIGQkBSgCOSUJICMCkBaiBViBFQRWKQQKAMLSDMHUBQaSKUHMIIDMgBIEScSGMJUAUSMaYGMSCUQyBaaeAQTMFIJERQlBMJGPGFYIOJGHFDGVYCGMMBUYsBLQTWAIJOAQPGRGAGGOgBKiBUYRUFOCiBIkBAWIHQEQLMCIHDXCVODBLNTTADFSLERDvBChBIPDVSJU9CQhBMBwBoBaOISQUEcLUBeGiBGMOCGGKHICSHCDOCAHHDCLDBELEBICeZEWeKauBG4BwBMKwBgBMSXIEGFCbFZOdMpBSAKfAPFHDxBHXGjBEDOGOUgBWHnBAbSZYEKKI2BMMIbiBJMCSKiBCaScGoBbAVoBEIWQQQFIPSEOPIACJSLOdUBKFCLICEFGTMRIAGFBXGLGBELGBNlBGPaDEFUFIGCFKDQRQCGDCPKAIFKEWLDHKTmBTKbKDCHKBGHO3BUBEJQGGLGImBKIJMDBVINWEGzBFRCHEDJFBXABEECBHJEJDRGRTPDXrBnBNTBJKVDThBXZdJnBIPLlBEpBFPRnBZhBHZPNNVAVRXIFDNvBxBJPTHLNBJLLRhBARILVnBCLPhBftBETHRTVfzBHaDBRKEHBBVBLGCOFFEIAKDNHHFQFJFBNUBFFAGDDJKCDNRBXOPUQsBBQFIFDAJJBKAELVJGDKGFHGBCKKKNlBViBBOLACDIAHRMBSXxBcdcfOAEWGBMPQIUGCEADBEDBDKHCEFCIQDEMBKMOEJIAIRDCIBCBDFIGOMFDIEDAGDGIBBGJAEDDDAGFFVCAGHDPKCIHMCEECCIHHLMTATHALKCBBHBFGKiBIQIAFGKWDQPJEINAFFJGFJZNDEDBENGAVLMMAGjBTLAFFYAOGIJDEAJDAAFJDNGTBIFADQDBFVKDJSRNDBIBJPEBFFEDHVKGGFGGECGJJDEBDCDFDAMDFBMBHHBBEFHAGRDAKHDIIDGFHAOIGBEQIDEGMAGRCOGNAMEVALKbGEEQBRCHDbBFPKFNBRKpBIJOLCJMKIGBFKGUBMIIQANCHDDHEJJXJFANTTGMHKLCNFDFEHFEAKVBDQGKQNGACGRWLBGIDDCGRMCGbOLBCQWEJENFHQJCMTATOHAVOBEFACKfORBHHCMHBHMHELIBAPKLEhBDFBAFABHFKDJLFQGKBEIDVDFBCCEBCPZFCKIDBAGFECHHDEABHLFDMELPFADHCBFLEBGNAVICONKHBBFECBLIRLFAEJBLIGLbKSNCJIDJLHELHFEDDFIFAXsBCIFCCKGEBQQEKERDDCDDHGZAEKMGGMCMDKATDBADHACDJCCDNKEEJCEGJEAHFMFCCFBDNMBBKNFDREFDEEFEBDLAGEJEAFFADOIFCICFEEIDfQLABILCBDPGCEHCAEHDXcRFBGQGDGDFDCECFIBIBBDEEGRPCGHIUGDEOMFBAGBDDCGFHABFHCEIHDAGOGEMKCHAGOIBLSbIAKOOEMBHRPALcTCFVBJEDILFbGfDdABGEALMGIHCIEDCGMHeKQWIDOKQQEEQPcCIDAGIGoBHKNAESHBFFOVGbFJAGDDDEFWHCCaDZMNDPEVUHIVHDbCHFLVEBAEADPLLPbDLMDDDICEKBEKDILALRNAHGAWYcECIDDIIABMEGBFECDMEBECCFGCBGPAJHALFDLDDICHRFRPCFIDBTEJQVAPEDDJEDBFFFFCCSJgBnBODKNOIQAeGQDKTWNcEaJQEIKBKIKAMHOEQMCKSKBeEACUNAFGFcIAEEBCMGCDGEFCCCKBEGlBDAFLPIHBFIPDFIPNTCPLBpBEPaGUHiBdWHUNKNCDGNAHGEAFOJCFBHLfHJJPPATMCEGKDISMBNEIMICADKABDMEEPFFMGKHAFGDCEBLMCKTICGFCEKlBSPCCAHRhBOxBILEfKHMdAVJbQNYjBIdLNFCEDHFnBJGFJBNQnBgCXMRELMAGGDLKBIMACITiBCKFGDACFDCNcCGAHGDOUGECDHQCaEIOAHCEEbeCELGCRPbAJZdADGEPRJEGHEAZnBhBXPPFAFKJDFEAYDKCECDCEFQRGPFDQLGJNGLOFFRKAHDRABMANFAFGFDNIJFBHFCCBJJRBPELOANJCCHHEPLKDEECDAGGAGTOHFJYIJFRDjBCACGBCCFCCKNEDBADKDFDGDhBDDFfIZBHNFQCACKFLJDHCCDHADKjBcAHdFKFNFIZDXKHICIHgBUMVBREJBHddHRAkBNOEACCHBBGDAJMdSGSFOJEBKDAXORYIZLBBEBEAFCDOACRRNGAFNbILARHnBCJKNwBDAHMFHBNDECCJDHnBDGADLBIFGICDFHAfFJLKHFHMHcCIMEBODAJQXDALJZIZAJDGFFEZGCCFGCBHIACLIDKTBDKGURAKIJGhBHTGGCFEECFBAFPGEEIAHHFKGBRCEARIBELDJMaFCDMBQIDDOKAHEGKDBBIICAckBwCUMWISAeFUNEDDHWXANFAIhBDIDHAfBBAIDJKfFnCDBDEDTJPJGFAHDFCIDOEBFEADDOAJJHCODHBGBBHHABBKCCFFFMFFEGSMBDNERDAFKBJHIDFFAIFHRNGuBoK8hCCRFNfbfqBAqBHMDoBbCDITXHZnBHPGPFZ0DmBBwCWQhBQUkBlB4BbCjBUymBkYBOQIOAWHHIKFDjBHFVEcwvB0ZPECMFHBgBCCAHIKDMIIEBKEGPJZa45BwWLEBMHMEECFGGUDEMCXFGDBILQw0C6UENBNbACOFCBESIM4rCyMDKHECgBKNMBKo9BkaBEUEQJPNQm_B0ZCLDPPOBCAECDEKMwsCsMEcIBEDDRFHU6zB6kBAQGKGAENLJCGBHJDCGKo_CySCDHFLOCEW-pCwSBHCDEIAHFBDGFFBGFBAEI4pCiQPMBEQBK87BiYDKIKGPECMwlD-QJSKBDBKBAJKmhCseFaDGIFGVU0hC4TFGCGEBCKCJEADHEFJKIk_C-SHKOACHOskCqVIAAHJAAIFBMIM-aibENDDFBEGBII85CiVHFFGEGG4gCiKEOMBIwiC0HOGCFLDI-xCyPEGKEFLKswBcDRHAGIAIK6YmXIHAECHHAImiCiXEDHFHEO88BsXDGACGHBEKAEFIkzBAOMGCADImmCiQFCCGIBIu0BmeDAFGECIsjCiWGEEDHD","shBkyBIhBiBJEDcMEIMLIREDGBwBIICsBjBATG3BsBfMHMKeJGJYFaHIFObMFUKUHQASLKVGPMLJHCfXXCRH3BzBVhBfbRbVVtBFTMNQhBeIgCHOVUPmBAYMkBXApBWxBiBRYDCTZNFjBDdLpCKnBQPOQiEvBwCnBeDIKU8BkBOcCmBoBuBAGHIJoBJUhBShBiBpBSdYdMTATSnBQROXAXOtBAfOvBKnBiBnCEBIGCOYEkB8BiDwCyB4BPeAoB8BKNwBdiBNCLBbyBKeNiBbSXuBZGVSTAJFBEXF1BR5BMjBYRUBWYSKSqBLiBAcJmBJOCGaC0DdK1BSXMZWHSKkCwCkBiCUaDOzBQJY0B6BAUHYAQeWauBkBqBeWMGKBR0BH8CQMsCMwBiBiBHckBAeFYa6BGqBWqBBOfiCEQIOaQiBgB2BgBaIeAcKSaSOQNUnBUPiBxBURkBhCQJDOEMUiBFcKkBCiBgB0CBiBOOISTKFgBPYrBHLETQLCAIiBqBIaCkDOiDJwBKaiBRmBEcVcDqBckBQWGSA8BPMHEFEpB8CHcLSAMLmBJKCAKSKmBRGTaReDQLYHKISNkBNmBeIsBHeAYgBwBAGXKEOWCSIUDUuBcaasBUOcKkBePYfiBrB8BBcIiBDaT6BCQLSBOSqBMOAyBkBIGHOBGJWGMLQEEFQDMIKWOMMEKKWJIAsBaIKQBKHIPARGIaKUUWASFMaEDECAcOIIeuBcScMEKMBauBIcMiCoBIMBIIAKNQlBePSbmBXsC5C4BzBGLbVpB5BVDRPINkBRIPItBTlCDd7CDnBOdH3BChBItChBETkB7BE_BUxB4BdiBHoBfMBAOJSFaD0BYewBe0CSKI2BYkBcqBrBqBgBAyBGiBMIwBAOFKJUlBYVWJILGXDRCRmB3BIVJfANU1BGpBMlBIP4BvBINDV7BlBpBtBBRPTpBHHnBBbhBdFEDWJEPDLJNZAdNJBHbKjBBvBPPJHRENREPD1BpBAHUPGdiB3BO_BBPIXqBrBOtBQPYLEjBQBsBxBMBIMEAKLMFKGoBJTTTBLLVCXbxBJRTCHepBBXhBdNfXXlBPJLDNElBJLtBVnBZPBdIxBPdPZXTLXAfG1BdpCHNPENhBLrBXNLT3BRXZLXDDFXAHZNVvBV3BCnBFVRVlBVZXDTNNrBRAHJNDFAFKrBHhBX1BhCDnBdrBDBVMvBOlCJbTGDALIDFTTPLTDNGFMASbrBNPL3BNLHnB9BCPLnBGHJXBlB5BRVTrBDZHFHBbQ1BBThBDJHLPVtBhBjBXxBbCPLJBPjCAdLZItBnC_BwE8rCgjCgChBWfSP6BJSHqB1BQNSHKCQOiB8BaEMDAGICQHIGIPKIOmBUKDIkB4BQwB6BOiBYOaYa0CI0CA0BDICWWmBLuBoBQWKIAIdeZOnBAtBNbCRYrBYOWAKrBElBApBNpBvBVLTHZMpCHvCKlBbnBPVRhClBrBPBVLfFDjBIXXfzBdRpBNLCGJ","8tB4pBApBiBFAFWQQbODoBIGAkBbBPGtBiBbKFKIYHGNmBHIDKXKDQIQHMAQJIRENKpBbRCNFrBrBRbXVfpBlBFPKnBkBG0BZcNgBASKeTBjBSnBaRWPVJFdBXJ7BGfMNMKqDnBgCjBeIQwBgBKUCgBgBmBZ8BbObahBQXSnBKROtBWTARKVBVETKlBIhBa5BCBGQWCesBsCgCsBQAgBJYAgByBIL0BdODOKaFOEoCkBeyBWUGaoDwCmBMmBG-BHgBCODaAuBeUEAKMK-BMmBccFMQKSHmBWwBEiBSkBBMb0BKYvBWHKBOGWPeGwBLqBLWRS1BQfSBIIyBiBSgBaDIfQAQQiBM6BECGWKIGYlBiDJULILkBaE2BRQNEBDGGBWLIA6BbATYbKdDFHBJRJEPDALQEHHCBSKBNTDMADHIAFDMGGFKAILCRBHLBCHHGFFICADGBGIIAMRBUMAAESHeIODICEDCGDGNDLMVHLIFgBGMMJUBHILCHOHeiCAiBLhBSRCHKZQFMaJAEBBbOOEJEEQEDQORKDGEEGDCHGBDQIHMBGQNCKKKBJKGGFKKDBKGBEKHGDkBaOBQCGDCcFQG8BG6BVSKuBKeFCHNTJZGTWXFR1BvBVlBfINOPLHbWdGNOBcPeEYPYD8BmBgBE8BRGlBsCFYJOAKHeHICAIQKeNGRWNYBMJUFIGsBVeaGiBHsBcoBBGRICMSAOIQDQmBWWWkBmBUcYLWZajBwBBWEcTkCCMJOBMOiBKMAoBcIEFOBEHQGKJOECFOBKGISKKMEIIYFiBUIKWJGLANEGWKQOSCODKUGBAWMIGYkBYOYKEKIDU8BS2BiBIKBGGCWrBYJOXgBR-BpCwBnBEJVRhBvBRDNNGJeNILGlBRxCrCDfKXFtBAbG9BdCPetBEzBSpBuBVcHgBXKAAKJODWDqBUYmBamCQyBaeYiBjBiBcEkCKGmBCUNSdsBhBGVBbgBrBGRFlBQrBGfKfGLwBnBEJBRvBfflBBNNPhBHF3BbXFCDSFENDJHJVAXNNVGdAlBNNJPlCiBlBUHYTUHuBHiBGWDmCsCmBbedcLSCgBbOFeHiBKqBLyBECEPiBCmBFcKuBXkBEeUkBbOPgBCIkBqBQiBYEAFIECDQAWOSSGOAOLQUOEDmBAaJYBWVIZBDMDIPFJVDFFLdEBOgBMAAEUGGQLWCMKSBWMSKDJlBGEEcGHDLEGGDASKDE7BIcDKEOFSGGEBBHGECZEACJBDJCANK_BECFOEQBOIAGRFHKHHKKKFKDWGuBOADLGJAMIBDLCLIUSIEFICNpBRRCDEIKGCDGBFZCJGBNXJpBFBCDAJXPGTPFDJRAbTEHHFEHUTajBJRGBBFKBBHIDDjBTJFZGFiBDICMcMGaBoBSGDeCBTSfFHHABJyBlBITClBFNPPvBpBZNFPE1BLULDFVJNNHLBZRLd5B1BFVXZHB5BebIdEfOhBJrBTlBIfBjBMPFJNVNpBJlBPTNRD7BCZJRNdLrBFjBTVCGGDKxCQpCrBlBGnBNXNlBdrBErBZ7BHJLCLbJrBdPtBNTpBNBDTBRlBlBTtCBRPPfRVTBPLJjBNAFJNBHIjBHbTpB1BBfXjB9BS3BJVPEDAJIBFRPLHPDLGFKCOVhBNNJ1BRdxBCNJhBGFJRAftBPRPjBBVHDdOrBBPbDFFbzBZdRnBXCVLJ3BAXHVIlB2BknBm8BMVQLcnBQPezBOHBWScFWI6BYkCAcQaPIFaLUjBHJCPOJANXdVHhBVVNfCHcyOqgBNtBGTYZSAQUOIOiBJcAYHeJMxBAETM6zDwpCCXDRHMHaCEKs2D4nCFBFOAIKCKq4DwnCCWOMAHHDI43D0pCBFJDAOG04DioCKCPR","otB6vBoCNDhB9BFFHAJUZS1BDVP3BkBhDTZTbSZBLe5CiCnBGRO7BSLMrCeNOpBKtBIjBBvBWjCDhBQTQxBbJARKnBInBY9BRdnBdHXLzBanBAHOJADcISEYDKVSHgBEcyBcckBMWcUcKsBwBOPmC2CuBiBciBGgBQeEAKqDnBgCjBeISwBeKWCgBceEMHIHgBNSXMbahBOXUnBIROtBYTARKVBVCTKlBIhBa5BEBEQWCesBuCgCsBQBgBJYCgBwBKJyBdQDMIaDQEmCkBeyBYSEcoDwCmBMmBEgCHeEQDYAuBeUEAKMK-BMmBccFOOIUFmBUwBEiBSkBBKZ2BKYxBWFKDMGWNgBEuBJsBNWPQ3BSdSBIIyBiBQgBcDIfOASQiBM4BECGWIKIWnBkDHSLKLiBWG6BTQNCABEGBWLIC4BbCTYbIdBHHBJPJCPBALQEHHCDSMBPVDMADFKAFDMGGFIAKLCRBHLDCHHGHDKAADGAGIIAMRBUMBAGSJeKOFIECDEEFILDLMVJLKHgBIMMJUDHKLCJMFgBiCAiBLhBQRCHMZOFMYJCGBBbMOEJEEQEDOOPKDGEEGBAJIBDQIHKBIQNEKKKBJIEGDMKFBKGBEMHEDkBaOBQCGDEcHQG8BG6BVSKuBKeFCHNTJXGVWXFR1BvBVlBfINQPNHZWfENQBcNeCYPWD-BmBgBE8BPGnBsCDWJQAIJgBHIEAGOKgBNGRUNaBKJWFIGsBVeaGkBHqBaqBAETICMUAOIQDQmBWWWkBmBUcYLUbcjBwBAWEcTkCCMJOBMOiBKMAoBcIEHOAEHQEKHOECFODKGIUKKMCIKYHiBUIKWHGLAPEIWIQQSAODKUGBAYMGGakBWOYKEKKDS8BS2BiBIKBGGAWpBYLOVgBT-BnCwBpBEHVRhBvBRDNLGLeNILGlBRvCrCFfKXFtBAbI9BdCPevBEzBQnBuBXcFiBXKBAKJODWDqBUYmBakCQ0BceWiBjBiBcEkCKGmBCUNSdsBhBEVBbgBtBIPFlBQrBEhBKdILuBnBGJBRvBfjBrB8BL0BXiBHoCtBmBOGKGCEKkBqBOgBYECFIGCFOCWMUSEOCONQUOEDoBAYJYBUTMZBFKDKPHJTDHFLdGCOcKACESGGQJWCMKSDWMSKDJlBGEEcGHDLEGGDCSKDC7BIcDKGOFSEGEBAHGEAbECCJBDHCBNM_BECHOEQBOKBEPFHKHHKKKFIBYGuBMABNEHAMIDDJELGUSGGFIENpBTREDCIMGADIDFXAJGDNVJpBFBEDBJXPGTPFDJRAZTEHHFCHUTcjBLRGBBFMBBHGBDlBTHFbGFiBDICOcMGYBoBSGDeCBTSfFHHAAJwBnBIRBPEPDPhC9BZPFNE1BLULDFTJPNHLBZRLd5B1BFVbb9BgBbIdCfOhBHrBTlBIfBjBMPFJNVNpBJlBPTNRD7BEZLRNdJrBHjBTVEGEDKxCSpCrBlBEnBLXNlBdrBErBZ7BFJNCLbJrBdPtBNTpBLBFTARnBlBRtCDRPPfTTRDPLJjBNAHHLDHIjBFbTpB3BBfXjB9BS3BJXNGDAJIDFPPNJPBLGDKAOVhBLNJ3BRdzBCLHhBEFHTBdtBPRPjBDTHDbMrBARbDHDZzBbfRnBVCVLL3BAXHTIrBKZJpBCfqBKkBScBANMRDRAZOtBOJmBASJEJBZFJdNc2O-qBDrBNvBGTYXSAQSOKOiBJcAWHeJMxBCyBwnB4kCSNclBQPczBQHBUQeDWI4BYmCBcSaRIDaNShBFJCROJANXbXJfTXNfkB65C6nCCRSLMRWHkBZ0BJiBGYDmCsCN0BLY5BWzBJlBKbAnBNLHKi1DirCDSZEFfYFM6zDyyCCXDRHMFaCEIs2D4wCJKAMICKs4DywCAWOMAHHDI43D2yCBFJDAOI-4DmxCJJFJGS","yxBq5B-BLBjB7BFAHSVOvBATNvBe1CPVPZQTBLarC6BjBGNMzBSLK_BaNMhBKnBIfBpBU5BBdOROzBXPIhBIhBW3BPZhBtBPtBWjBCFMHADYIOCWBIRQFYCYxBmBRURINSJEV-BpBmBHQVOhBiCCqBLSMUEWZoBSuBAkCSiBAWO4B0BoCCiBKaUeISPOCGTwBLMPIfoBPkCLQXQfkBtBU1CANJJhBnBYhB0BNEbHBMEGeMMOIiBFcLSBWfSBeOHGHFBKAAHEIWGEBHOIMGBGHeCDJMFUGCKHEQEFHEFSDAHoBEiBKQDwBOEDFJOJYBaKQAEBDHJAKFOCACHAAOUGaOKDKCEGDIICIBFDAHMJ4BKMJWBBCMAYIeH2BFQESKFHGDJAJLLAFIPAQPYDAGIAGMGAGUFEWWCIJkBEIHIgBCKGAFQMADIAEIKBCELIDMOEJAKcEDDKOGLCBGIgBWGEBLMICBIGBHIICADKIGLDUMCEBDFQGEPCKEBOQIHFRICBKGIFOECCDGGCfEKDOEDCMKETKYEQRaJEFcFVITUJCCIJBBSGABFGEHMGAAGIBBIMGFCBIKADGIMcWwBcoCUQPsBHDFEDEGIACFKIMCCTKJEEEKDKRKd0BdCXSJJFMLGHDALFCCIFInBIDHENRCDFEHLKHOISakBUUIBEO0B0BiByB4BwBoBWOEAJSDaGuBROLAEEBmCdGFAPSTMbRZVCBDAHOEFJQKBNRBKABFGADDMEMDGJAXHBAHHGFDODEIIAKPAQKAAEQHaIUFCKNBJKPHHCLiBGKMHQDHIJCHMFYEE2BBeJbOPCdYFKWJCGZIKEHEEOEDOMPKBEICAJGABMGFKBGOLEIIIBFICEDKKDBIEBEKFEDgBYMASDEYHiCKyBRSImBGcDAFVnBGRSTDPvBpBRfbGNOLLHVWnBmBNaCUNUD2BgBcC0BNGhBgCFkCXICAGMIcLEPSLWBKHQFIGmBTaWGeFmBYiBBEPICKQAOGOBOgBSUUegBQaW_B0CBSGYR8BCKJYUoBAiBYGEFMAEHOEKHMECFMBIEQaQKUFmBYSFGLALkBaeDISGBAUKGEWgBSMWSKBSyBOwBcGKBGGASlBWJMTcP0B_BqBjBEJMDObYZYHkCfoBVSNiCBsBRMJAFKVebSCCUTIIGiBRuBRECoBVdNBLIMKASKEBFDKLENSHSNJEKJGJBDAIJECTiBbGHFGHDIBBFPDKACDTpBBNKXSXSNkCVUNUTGZQNFLRBFFJbECMaKBSKEOJUMYBUKQIDJhBGEEYEFBJEEEBCOIDCxBGWBKEMDQEEEBBFGCAVEACHBDHCBLK3BCCDMAaIAGPFFIHFKIIHcGoBMADLGHAMGDBTGQQIEFICLjBRPEBCGKEGFDVAHEBLTHjBFBCLTNEPNFDJNCXRCFFFCFoBxBHNQTDfPHFVEFeDICKYKGWBiBOGDaCBPOdDFHAAHqBjBGPBpB5BzBVNDLAvBHSLDLdNHJAVPLZxBtBFRXX1BcxBKZMdHlBPfIbBfKLDdXjBHxBZjCAlBTZJnBFdPRCEEBKnCQ_BlBhBGhBL1BlBnBEjBT1BFHLCJXJnBXNnBLPjBLBDRAPhBhBPjCBNNPbPRPBNJJfLAFFJDHIfFXPlBvBBbTd1BQvBHTNELGBFPNJHNBJODMT5ChBbrBCJHdEFHPBbnBLPNrBFHHBTMlBBPWBuBUWAIFapBQNMFYEHrBJLRJJRF7BdPtBjBNZDhBbHhBIVVMPDlBKnBMHiBBQHCHAXFHZLwBo0BogCdXFbRTLTANKJOb2B5BYtBMHASOaDSIyBW8BAYOWPIBWLQfDVOHAKo2DsgCDQVCFZUFMo1D8mCCTDPHKDYCCaqpD8xCBDEDEEIHBHLKHBAGHGEEMAmBZIu3DqlCHIBKICKk5DklCCUMIAFFDI24D-mCBDJDAMI05D2lCHJDHEO","m4Bs1B-CjB3BFAHQTOrBBRLtBctCPVPXQTBJYnC0BfGNKvBQJK9BYLMfIlBGdBlBS1BBrBavBVPIfGdUzBNXfrBRpBWfAHMFADWIOCUDIPOFaCYoBWiBwBWOWIkBoBMN4BmCwBkBMSGaQYI2Cf0BbYGOmBYISCaaeLkBJOTKVWbMTOfINMlBSPANIfAzBQZWzDKJMCGTsBZSbkBRgCJQVOfgBpBUtCBNHJfjBUfyBLCZFCQaKMOIgBHaJQBWdQBcMHGFFDKAAHEIYEFOGKGAGJaEDHMHSICIHEQCDFCFSDBFmBEgBKODsBOEDFJOJWAYKQABJHBWBACHAAOSEYOKDKCEGDIGAIAFDCHKH0BIKJWABCKAYIaH0BDMCSMDJEBJBJJJAFGNCOPWBOQGAGSFESUEIJiBCIFGcCMGADOKADICCGMCLIBKMEJAIaEDBKMEJCBIGcYEJKGEAGEBFIGCADKIELBSKEEBDFQGENAIEBOQGHDRGEAIEIFMECCBGGCdAWEDCMICRIWGQRWHGFYFTIRSJEEGLBAQECAHEEHMGACGGDBKMEFCBIKADGGKcWqBaiCUQPoBHBDCDEGIACFIIMACRKHEECIBKRKbwBbAVQJHDKLGHBALDAAIFIjBIDHELPADDEHLIFOGSYiBSQIAEOwBwBeuB0BsBmBWMEAJSBYEqBPMLAEGAgCbGFANQRMZRXRCDDCHMCFHQIBLPBIABFGADDKGMFGHCVJBAFFEFDMBGGGAKPBQKAAEOHYIWDAINBHKPHHCJeGKYJFGHCHMFWEEyBBaJZONCbWFIWHAEXKKCHEEMEBMKNKBEGACHEABMGFKBEMJEIIIBHIEEDIIDBKGBCIFEBeUKASNQEUDkBKMEWcCqBJGCewCkBYawBMCYQIAIFCOKCCGMC6BdUFSNIAEGcOYGSWQBqBUqBGyBPoBIiBbKbCZYROFICCIOJUIEFKBEFOEIHKECDMDIGOYQISFkBYQFGJBLiBYcBIQEBASKGEUeSMUOKBQwBOsBcGIBEGAShBSHMRaPyB7BqBnBMFOZUXYF-BboBTQN-BBoBPMJBDKVcXSCCSTIIEgBPwBNkBTbNBJIKIASKEBFBKLCNSHQLHEKHELBBAGJEERgBZEFFEFBGDBFNBMDRlBBNIVSVSN-BRUNSTGVOLDNRBFDHZECKYKBQKEMHSKYBSKOGBHfGECWGFDJEEEBCOIDCvBGWDkBEEEBBFGCAVGFBDHCALIzBCEDKAYIAENDFIHFKIGFKBkBESICEDBHEHAKGBBTGQOGEDICLhBPNEDCIIEGFDbMsBGEEDGWKDBTILBJGIAYCCGDIfFXBEBZMcAOERDLITFUGMHsBIOEBBFKAEFLJEHCKGCKAMJFTHFKDFXEJBLGEEHEDEDPgBOqBEBIXCBHYECOTIDCJBMFCNYmBPITDPEMDOIEQZERJbLABMALGFDNDDLBGAGRIBNVOJCGEHBNCEHNRBXRoBIAVJBBDICKFDGEKKDDFEACGJEDGEOGCCIBegByBEAMOKBFLIGGRiBXXpCFjBMbGfBnBHZUCeUSSKC6BzBB3BJJRFJMPINPXTRDTEfPBFEP8BNcCChBHDHNEbRVUJGRjBVHPGXLXDAHQhBUfErBLXAXGHBrBOXB3BKtBAXLHRCbjBBHUOQLOESWaFB_BgBdEbM7BXdIZBfIjBZhBHtBX_BAjBTXJjBDbPRCEEBIhCO7BhBdEfLxBhBlBEhBVxBFHJCJVHjBVLlBLPhBJBDPBNddP_BBNLNZNRPBNJHbLADHJBHGdFVPhBrBBZRbxBOtBHRLEJGDDLNLHLAJMDMRICUDSTBHVNGdDXbrBJOdBNQPATLRGFLATFHfHPNrBHDXKjBBNUAsBSUAIDYnBONMFWEFnBZTJPD5B4BNIKQEOREPCvBLbKZLjBEHFNbVDPCxBLJJZJJKTALFHPCTUFKAaFSPChBFREBaXJWo2Dy9BBWMIGOCWDOWFEBBdLJRjBM4sDwjCCPDPFKFUCEOo2Dg9BPEAOIICHGHMAayhD2tCBDEDCEKHBFLIHBAGFGEEKAkBXMw2D08BLJHKQGEADDI4uDiiCHQIECPKswD-hCCSKKAFFDI-vD4jCBHHDAMKs1D86BIIGDGEFF","ygCyzB6CjB1BFAFOTOpBARNrBcrCPTNVOTBJYlCyBfGLKtBOJK7BWLKfKhBGdBjBSzBBpBYtBVPIdGdUxBNXdnBPpBUdAHMFADUGOESDKPMFaCWoBUeuBWOWIiBmBKN4BkCuBiBKSGYQYGyCdwBbYGOmBWISAYaeNiBHOTKVUZMROfINKjBSNAPIdAxBQXUvDKJOAERqBXSbkBP8BJQVMdiBpBSpCANJHdjBUdwBNCXFCQaKMMGeHaJQBUbQBaMFGFFDKAAHEIWEFOGKGBEHcCDHKFSGCIHEQEFFEFQDAHiBEgBKODqBOCDDJOJUAYKOAAJHAUDACHAAOSEWOMFIEEEDIGCIBDJKJyBIKHUBBEKBWIaHyBDMCQKDHEBHBJJdIONWDCGGBQaFIWcJeCIFIcAKGADOKADICCGKCJIDKMEHAIYEDBKKEJCAGEcYEJKGCBIGBFIGCADIGGJDSKCEBBFOGENAKEBOOGHDPGCBKGGFMECABGGCdAWEDCMICRIWGORWHGFYDTGRSHCCGJABOGCBFGEHKGAAGIBBIKEFCBIKADGGKaUqBagCSONoBHDDEFEIGBCFIKMACRIHEEEIDKPKbsBZCVQHJFMJGHDAJDAAIFGhBIDHELPCDFEFLIFQSgBcgBIBEOuBuBesBiBiByBeOEBHSDWEqBNMLECYHsBVAPQRMXRXRCBDAHOEFHOIBLPBKADFGABDIGMFGHAVHAAHFGFDMDEGIAINAQKBAGOHWGUDAILBJKNHHCJeGKYJFGHCHKFWEEwBBaHfOHAZUFKUHCEXIKEHCEMEBMKNKBEGACHEABMGFIBGMJEGGIAFGCEDKKDBIEBCIFEBcUMAQNQESDkBIKEWcCuBHeuCiBWSqBGGMCYOGCIFCOKCOQNSTCMKEWV0BB6BGGPYWSLGKIFCGIQDAHMBGGGFKKUkCTFlBVNAnBIfQHFlBBXJXAEQAHGBFSIEDEQQEUICAGSCceASDKDgBgBSDCIgBICFECIECEHEIcEiBNSAMCKMWMoBICOGEDCGKBCgBmBAOJaMiBSUeCMIwBJaSsBSATWdqBFWZEXSFeEBQSkBFaSF4BEcHuBIUKyBKkBUEjBHAORCRHFDLRDJLGNGKANSeCDJVENNfBZLCMFGLCdHAGFJNHzBEbQZIbQNkBPOCEYMZARCYOKBJUPOxBUHAGSBBDUIKBmCjBBFECCJERANDFEMHCFBBHQZsBhBkCjBDFKDFHGEGDOVAFCCSTUNsBXEJaZJIDDWPoB3BEJDEBLIEwBzByBffSDDKBCJJGHAAGHEGENKBFGDBFQZURSCCSTIIEgBPsBNkBRbNBHIKIBSMCDDBKJCNQHQLHEKHEJBBAGHECRgBXEFFEHDIBBFNBMFRjBBLIVSVQL-BRSLSREXQLFLVFHXEAKYKAOIEMHQKYBSKOGDHdGECWEFBJEEEBCOGDCtBGWBgBCEEAAFECCTEHBDFEBLIxBECFMCWGAGNFFIHFKIGFKBkBISIBDJEHAKIBBRGQOEEDGCLfNNCDMMGFDZKqBIECDGWKDDTKJBLEKAUGEGHALGNFXBEBZKqBERDLIRFSGMFqBIOAHKCEFLJEHCKGCKBKHDTHFKBFXEJBLGECFGFCBNeIgBGICJINCBHWICKRGDEJBMFCNWAOEAILDQQAIHMrBDPEMBOGEQXERJbLABMALIFDLDFLAGBGPIBNVMHCEEXFFRBXRmBICVJBDBKCIHAQKBBHEECENICQGCCGBeewBGAEIKGGBBNKSOAGNLFEBDDSCCBFBIBBDKCGVBUecSoBEBDHMRBMHGEIBKEICFAACMkBGkBFcQSSKDAFFZuBJUZATFJTFlBhBDHlCBnCLPEfUVnCFjBMXGfBlBFZSCcUSSKC4BxBB1BJJRFHMRIjBjBtBBTNCVfFHFT1BVdOXDHGVBLGHBHGFHDnBFVGHBpBOXB1BIrBBXJHRCZhBBHSOQJMCSWaFB9BedCZM5BX1COhBZfHtBX7BAhBTXHhBFbPPEECDI9BO5BhBdEfLtBhBjBEhBTtBFJJEH5BfLjBJNhBPPANddN7BDNLNXNPNDLHHbLADHJBHGbFTNhBrBBXRbvBOrBHRLGJEBDNTVAHKDMReBORAHVPIZDPXvBDDJQdDLSPBRJREFJAXjBLPLlBFHHARKhBBNUAqBSSAIFYjBONKFWEFlBXTJPD1B2BNIKQEORG3BLdKVLlBCLHPVNB_BLHHbJHIRCLFHRCRSFKCaHQPCdDTCBYVHI2vBqnCAHOAAI-B6rB6vCASDHJKKUMCAKBCAFPFGcEEEDFIECBGgBOINiBNgBACLXFJJOTCLLNFZlCCBGFDJQa6xDy7BAWKGGOCWFiBCCGLBQUXAnBLJRjBKm0Dk9BJFDqBQJELQ0xDi7BJGAKKGAHGFMAJHM21Ds8BLNBCBGIQKAI0oDohCCRBNLcM6xD6-BGDGTNOBGIDGiyD66BJNJIIuxDo_BKJHHDOIyqD6_BHOKGARKksD4_BCQKKCHFBIqsC07CDEIIIBI4rDshCBDHDAKKgxD-4BIIEBICFFGkyD8-BHSMLIg0D08BKBAFJE","0nBwVylBFBCPJNENGBqBeQiBCBLbjCxB_BDGuBTkBJKAQMiBDULKLSxBQPSJHZGdYHMRKJUKoBAsBDIRSdBZFFTzBvBbHPIHMAQQwBAUXeHeTuBHgDbIFJLDZEPFFIFFHPALGJfBLGDMTMMkCkCqCSOQCIGCeMoBEWBGFCMuBGGUDKCOOAIIEOJUdMAqBc2BQYC2BoBgBiBOsCSOuCgBKKiB8BcmBmBiCEkCJAO0CLcRCxBeEqBKSdaCekCW2BDICWOSaAUaEgBUOEAJGAwBzBgBAMNSD6BMuBH8BagBPiBBcUaKagBgBYkBsB8BgByC-B8BgBGIIAGEcGkBSeWeyBSEEIFMkB2BOeOK0BYOPWLCDLpBCLcJIHWhBEpBYDSEKMUbCtBQDOUMEMJICGJAYKIGDFNGBEUGEQBUIKHOAUWICCBBNIEMATPEDSIEHFLMOCPGBCOIGQLQGSAKHQEEHFHSGKJICKOKgBUDGMgBCOIOUgBGEYQHKQSJISFKEGQNEGAQKKIRWIAKFBLQCIQNGEGDMMQGEOGGWEKIFiBEkBMgBOKBWSSJGHFWuBVeMIGLIABPIECDaUGSUVmBjCCRBlBCBXRbtBHZEfUZYTLjBR5CUCOODEEKMCCIiBU4ChBoCEiBDaJWTStBQDqBEoCciBAWLSXcTsBHkCGiDyBcyBoBmBSK2BOIQBaIkBWWoBKNZRPRfBZELKJOCKWWSMEIBAnBaKYF4BGBfCTTXEHUAGNQH6BDELA5BWhCFJKEEDBFpBjB1B_BV_BL3Bf_BlBjBlBtDbvBrB3BlBNVXRZnBZdHzBFjCVRCZUPYPoBvBgBNAdNfVXJLEJOpBKdBdJlBKVHtBBPFDFKLHNGBDDENBFrBVRXCLKLAJFNFBAHEDJPCHLDEFFFIHAXKBENFBKJBHMZKAEHDLIJgCBqBTmBHJnBFzBSvBFrCMZKNAnCOF-BSMBSRUdBJWDQVIGzBzCZhBPxBXjBFjBJTbJZN_BTvBftBvBNFGDFjBEzBGZXxCDbLfVEXJjBnBHDJCTQjBCO4BcyBFIVKMOBIrBCFDFJDCRMAULDLCFM6BuCOcnBBbW7BHrBQZCZKlBFNEDLAzBFZGbKLCXV1DSBOGMLpBlCrBzBJnBAHKCCFONSHftCJvCbtCAtBFbflBLHNApBMFFLPFdPb_BxC5BPrBVrBBhD7BHADXCJGDANXhCFNFGdbHAVKdBfRHCHOPItBDbIGOCaMEAaIeQDYMUYILOAMdGFOEQQAOLMB2BLOR6BCcKWASBSIuCJWOaceFkC5BVbALLJZnBMJBJDJNbJLLL9BHVDBDYNcZYFORG5B5BnBbnBzCPE3B0CDiCHUbcbSDwBNqBMOAeBGFHEPFRJyCK2BD4CCMKWOqCNcOFEWDEBWFCDDFGIoCDGZKDDPERFPLjBADHcXcdQVOLWrBBFGNGzBHTAmBL2BrBmCjBmBnBahCBJFLWEoBNcfoBlBebKjCEHFLCbLXXCdDdWurC2ZkBmBchBaPLPTJjBJAGTANJCgB","glBwVmcFBCNJPENGBqBgBQgBCALbjCxB_BFGuBTkBJKAQMiBDULKLSxBQPSJHZIdWHMRMJSKoBAsBDIRSdAZHFRzBxBbHPIHOAOQyBASXgBHeTsBHiDbGFHLFZEPDFGFDHPALGJfBLGDMTMMiCkCqCSQQAIICcMoBEWBIFCMsBGGUDKEOMAIIEOJUbMBqBe2BOYC2BqBgBgBOsCSOuCiBKKiB6BcoBmBgCEkCJCOyCLcRCxBeEsBKQdcCckCW2BDICWOSaAUaEgBUOEAHGAwB1BgBAMLSF6BMuBF8BYgBPiBBcUaKagBgBYkBsB8BiByC8B8BgBGIIAGEcIkBSeUeyBSGEGFOkB0BOeOM0BWOPWJCFLnBCNcJIFWhBErBYDSGKMUdCrBQFOWMEMLICGHAWKKGDFPGBEWGEQDUIKHOAUYICCBBPIGMBTPEDSIEHFJMMCPGACOIGQNQGSAKHQEEHFFSEKJIEKMKgBUBGKgBEOIOUgBGEWQFKOSHIQFKEGQNEGAQKKIPWIAIFALOCIQLGCGBMMQGEOGEWGKGFiBEmBMeOMBWSSJGHFWuBVeMIGLIABPIECDaSGSUVmBhCCRBlBCDXPbtBHbEfUZYRLlBR5CUCOODEEMMCCGiBU4CfoCEiBFaJWTSrBQFqBEoCeiBBWJSXcVsBFkCGiDyBcyBoBmBSI2BQIQBYImBWUoBMNZRPRfBZENKHOAKYWSMEIBAnBaKYF4BGBfCVTVEHUBGLQH6BDELA5BWhCFJKEEDBFpBjB1B_BV_BL5Bf9BlBjBlBtDbxBrB1BlBPVVRZnBZdJzBDjCXpBxCMDcbGADtBKPgBVerBIpBUrBAHJNKCILEfUnBMrCN3BLfnBnBNeCOFalBDhBMpBFFMhBjCATIPcNUXDjBEdUZInBeVSdKHAJwBXDLgBBcKYBSL4BTiB3BFfVxBFbFEVTTDXLPCbMhCA5CgBHKtB7BlBfFLIRE1BIDEbLnBAdKDKEDxBFADZLTrCnChCVVBnDUCEVMGKCSjBONBFFDETABKXWnBTFMFAHJfWFKZKFIFBDNLNNAPLCNrBffL1BCLFpBvBNADIJDPQHCBNRDVPpB4BOYCUTBNHfvCJtCbvCAtBFbflBLHNApBMFFPKFIDuBEoBDOVSzBKLKJSXJTCHWHKLEFKBYGOJkBrBVFLAPdMNBAHPFLIPERJVCNJFNTHbb5BXbALLJZnBMJBJDJNbJLLTzCbTtBvBJRChBRExCoBrBG3B0CDgCHUbedWBqBNqBMOAgBBEFFEPFRJwCK4BF8BEoBKUOqCNcOFEWDEBWFCDDFGIoCDGZKDDPERDPNjBADHcXcbQXOJWtBBFGNGxBHVAmBL4BrBkCjBmBnBchCDJFLWEoBNefmBlBgBbIjCEHDLAbLXVCfDd","4f0VkcBEFBCNJNEPGBoBgBQgBEALbjCxBvCFdGjCGZIK-BPWFULWcqBKejBURWTKHSIqBB0BTSHCvBJDT1BvBbHPGFOBQSwBAUZeFeVuBHgDbIFJLDXEPFHIFDHRALGHLATDLGDOTKMkCkCqCSQQAIICcOoBCWBIFCMsBIGUDIEOMAIIEOJUbMBsBe0BOaC2BqBgBgBOsCQOkBSsBQKKgB8BemBmBiCEkCJAO0CLcRCxBeEqBISdaEekCW2BDICWOSaAUaEgBUOEAHIAuB1BgBAMNSD6BMwBF6BYiBPiBBcUYKagBgBYmBsB8BiByC8B8BgBEIKAGEaImBSeWewBSGEIFMkB0BOeOM0BWOPWJCFLnBCNcJIFWhBErBYDSGMMSdCrBQFOWOEMLGCGHAWKKGDFPGBEWGEQDUIMHMAUYICEBBPIGKBTPEDSIEHDJMMCPGACOGGSNQGSAKHOEGHFFSEIJKEKMKgBUBEKiBCMKQSgBIEWQFKOSHNjBCfbnCArBd_CCvBDvBRlBLJEDBbLTDT1B5CAPOPGZP9CHZArCOzBQZChCFLqBRINsBLuIgCWAiBdIAKKODDGMKmBHOHgBBAFGDLPCFLFEFFFIHAVMDCNFBKJBHMZKAEHDLIJgCDsBRmBHuCkEiBkBSIAPOJSrBIzCSfAdcFaVWLsBYEFBVGHIlBIJAPRJdnBDhBMdlBpCCTGPcNWXFjBEdUZInBgBVQdKHCJwBZLTBRTTPEFBFNJHETDFRHrBvCNLXhBnBfFLIRE1BKFEbLnBAdIDKEDvBFBDZLTpCnCjCVVBnDUCEVMGKCUjBMNBFFDETABMXWnBVFMFAHJhBWDKZMFIHDBLLPNAPJCPtBdfNzBCNDpBvBLBFIJDPSHCBPRBTRrB6BOWEUVALJhBtCHvCdvCAtBFbflBLHNApBMFFPKFIDuBEoBDOVUzBILKJSXHTAHWHMLEFIBaGOJiBrBVFLAPdONBAJPFLKPERLVCNHHPRHbb7BVbAJLJZnBMJBLFHNbHNNRxCdTtBxBJREhBTExCoBrBG3B0CDiCHSbedWBsBNqBMOAeBGFHEPFRJyCK2BF-BEoBKUOqCNcOFEWDEBWDCFDDGGoCBGbMDFPERDPNjBADFcZcbQXOJWtBBFGNGzBHTAmBL4BrBkCjBmBnBchCDJFLWEqBNcfmBlBgBbIjCEHDLCdNVVCdkC47CujCBREJJHGFFLWbAJGBDFKJHPGBDHEJtBbRVJOEKAuCxBHzBqBHyBAuCHYEOsBcyBMODYPkBBdlCDZERuBs4D-0CfBNEPHdFLsBEKQGaW0CWQMGNQH2BBGBCLA5BWhCDJZClBkBfIjBc","0lBqYsgBFBARJPEPGBwBiBSmBEBBNLRtC3BpCDI0BVoBLMASOoBDWNMLU3BUTULJbKhBaHOVMJWKuBCyBDKVUhBBdHFT7B3BfHRIHQBQU4BAWbkBFiBXyBHwDfIFJNFdGFFLAHIHFFRBNILNEXFNIDOVMQuCsC0CWQSAIIEiBOsBEaBIFCM0BKGWDMCOQAIKGQLWhBMByBiB-BQOBOE-BuBkBkBS4CSOqBWwBQMMmBiCiBsBsBqCGuCLAQ-CNgBRE5BiBGQAgBKUhBgBEgBuCY-BFIEaQUeCUcGSISOQEAJIA2B7BiBBONUFkCM0BH0BYQEmBRmBBgBWcMeiBmBcqByBkCkB-CmCkCiBIKKAGEeIsBUgBYkB4BUGGIHOqB8BQiBQM8BaQRSFGHEDPvBCNEDcHKHYlBExBcDUGMMWhBCxBSFQYQEMLICGJCaKKIDFRGBEYGEUBWIMJQAKGMUICEBBPKEMBVREDUIEHFLGCCKGECTIACQIGGBMNOCEGEDSEMJQEGJFFMAIEKJKCMQMkBWDAIGEmBEOISWkBIEKDOECUHCMIGULPnBCjBNlBJNHdEPDhBhBrDA3BF1BTpBNLEDAfNVHV7BnDAPOTIbDlBLnBBdLbA3CO5BSfCpCDLSDIJUHIRyBLmDU2BS4EgBYAmBhBKBMOOFDIOIsBHQJkBBAFGFNREHNDEHFFIHAbMBCRDBKJDJOTCHKBEJDLKLoCDwBVsBJLrBH7BS1BA1BFhBMdMPBhCEDDLSHmCWOBWVITMPBHYFSZKGSFMfBxBKNSAiCmBOBEfWfKrBiBZUhBKHALMBsBbNVDVVVREFBFNLJEVDHTJzB5CPNbjBrBlBHNITBPGrBKHEfNrBAhBKFMGF3BFAFdLV1CxCrCXZDxBIXKrBICEXOGKCWREVMPBFHDGXADMZatBXFOHAHLjBaFMdMHKFDDNNRPARLCPzBjBjBN7BCNDxB1BNBFKLFRUHCDPTDXRvBgCISIIEWXANJlB5CL5ChB5CAzBHfjBpBNJPAvBQHHPKHKD0BGuBFSXU5BMNMLUZJXCHYJMNGFKBcIQLoBZJXPHLCThBQPBBJRFNKRETLZCPJHPTJhBdhCZfANNJbtBMLALFJPfJPNV_CRHNN1B1BLTEnBVE7CuBpBENK5B6CDqCHWfiBdUBGBwBPwBMQCkBDGFHERFVBeHWBwBM4BBwByBsCOK6BsCQgBIoBgB0CKEkBLkBGWDKYBuBKyCWkCHARSPiBAyBXyBBWGaJILWVOFYGcFQlBUZiBJFLVhBbrBNvCQHIRmBtBHTGVOFW1BErBWPBnBPNHBPLRhCtBfjBXPdBXPJLL9BiBCMFaZeGmBYQAKTIrBE5BEJcQmBJSCWQQcUuBMEPWAcKSSYeUgBCsBZgBHIHHlCJbVhBfZ3BbFPhBHfRZXPbzBuBfMtCEHFNChBLDJTLAnBFhB","sjBgaojBFBCRLRERGBoBgBMEUqBEBBPLR1C7BvCFGYCiBVsBLMBUQqBBYPMLY9BUTYNJdKjBcJQVMLYOyBA2BBKXWlBAfHFXhC5BhBJTKHQBUW6BCYdoBHkBZ4BAgCF2BhBKHJPFdGFFNAHIHDJVANILPCXDPIDQXOMmCGM0C6CYSSAKIEkBQwBEcBIHEQ2BKIYFMEQOCKIGSNYjBOA2BiBiCQQBOEkCyBoBmBU-CUQsBW2BSMMqBoCmBuBwBwCG0CJASmDPiBTE9BmBGQCkBKWjBiBEiB0CaiCFKCcQWgBCYgBEUISSSEALIA6BhCmBBOPWFoCM6BH2BYSEqBToBBkBYeKiBmBoBeuB0BqCoBYUsBaiBcqCkBIKKAGGiBGwBWiBaoB8BWGGIHQsBgCUkBQOiCaSTSFIHCFPxBCPEFeFKJapBE1BeDUGQOWjBE3BVHDdpBXBDEJFBDIRBAQXQAPSJRFFGEhBLGHSJNARNFTAJRJFH9BI9BGXIFENFbPhBALK7BQhBCTuCuBwBCWKoBiBuByBkBU0BBoBfyBcIKYEBNObGHSD2DS-BQCDICULMAHdEDBjBaAcL6BKaBaLQTODsCKqBcaIaDIasBkBWc4BiBeK2BQ8BAiBNIIKBG5BDtDalBEhBHnBKVIDBLNRpBVZfX9BBbDDEXcLDTGNLHEHDNQRKRBLIDDFKNJRIBFLGJDF1BbXbEPMNBJCBHRHBAJGFNREHPFEHFHIHAdODCRFBKLBJOVCHKBEJDNKNuCD0BXuBLNvBF_BS7BB5BFhBMhBORDlCEFBLSHqCWSBUXKVOPBJaHSZKG_BlDhBnBT7BPRNbJrBLXjBJfR3BLVJ9BlB5B5BPFIFHrBE_BGffjDFhBPnBFBTIbLtBvBLDFEDDNQZKdBHJjBJdR5BnCpBf5BKZBPTXJrBLAIZAPLpB_CN_CNdVjCFvCDJnBtBPHPAzBQHHRMHKD4BGyBFSXY_BMNMLWdJTBDEHcLOPEFMBeKQFGFmBdJZPHNCTlBQPABLTHNMRGXNZCRJHPXLjBfnBLfPjBCNNLfvBONALFLRhBJPPZlDTHPP5B5BNVEpBXGhDyBtBEPM7BiDFyBCeFYhBkBhBWDGA0BP0BMSEmBDGFHETHVBgBHQB0BOkCByB2ByCKCII-ByCSiBKqBiB8CKGoBPoBIWFMaAyBK4CaoCJCTSPmBA2BX4BBWGcJINYXQDaEoBtBebkBJFNVjBdvBP1CSHITqB7BFhBWFW7BGtBYRB5BZDRLRnCxBhBlBbRfAXRLLNhCmBAMFcbgBGqBaQAKXKtBE_BEJeSoBLUCYSScWyBMERYEgBISWagBUiBCwBbiBJKHP5CfzBfb9BbFRlBHhBTbZRb3ByBjBMxCGJFPCjBNDHVNApBJfCF","ypB2WmeDBAPJPENGBsBgBSiBEANdnCzBlCFGyBTmBJKBSOkBDULMLUzBQRULJZKfYHOTKJUKsBCuBDITUfAbHFT3BzBdHPIHOBQU0BAUZiBHgBVwBFmDdIFJNDZEFDLAFGHDHRALGJNCTFNIDMTOOmCoCuCUQSAGKEeOqBEYBGHCMwBKIUFKEQOAIIEOLWdMBuBgB4BOcC4BsBkBiBQwCQQ0CiBMKkBgCeoBqBmCEoCJAQ4CNeRC1BgBGQAgBKSfcEeoCY6BFIEYOScCUaESIQOOCCHGAyB5BiBAMNUD-BKwBFgCYkBPiBBgBWaKcgBiBaoBuBgCiB2CiCgCgBGKKBGGeGoBUeWgB0BUGEIFMmB4BQgBOM4BYQRQDGHCDLrBCNCDaFKHWjBEtBaFSGMMWdAvBSDOUOEMJICGJAYKKIDFRGAEWGESDWIKHOAWYICEBBPIGMBVREDUIEFFLMOERGBCQGGSNMAGGUAKHQEEJFFUEKJIEMOKgBWBAIECkBEOIQWiBGEKDMECSHKQSJIUDICISNGGBQMKIRYIAKFANOCKQNIEGDMMSGEQGEYGKGFmBGmBMiBQMBWSSHIJFYwBXgBOIGLIABPICCDcUGUGAQXoBlCCTDnBEDTJFHdvBJdEhBWbYTLlBT_CWCOODGGKKCEIkBU-CjBqCEmBFcJWTUxBQDsBCuCekBAYLSZeVuBHkBAkBGcMsCoBGIUFSTGAsCoBcKYSSWOGHVRfDXEJoBZDLOtBZRFHPDZLZTfFbT5BN7BffApBdrDdhE7BbDTTRBlBblBzCbQhBJhBhBfPJNCInBCZSNCzBLvBbDPKXDnBCrBIzBONUJWV0BIDzBEdFLCFGAGXKJALFNFDBFGFLPCHLFEFFFIHAZKBEPFBKJBHObIAEHDNKLiCBuBToBJJpBF1BQzBFvCMdMND7BEFBJQHgCUOBUTUfBJWFSVIG3B5CbhBR1BXlBHlBJVfJZNjCTzBhBxBzBNDGFFjBE5BGZZ3CFbHTKDUKmBeqB2B2BsCMMMBePwBHsBSOAddbpB5CvCdnBJbAdKPOHWVCJfnCbMNBFFFETADMZYpBVFMFAHJhBYFKbMFIHBBNNPNARLCPvBfhBN3BENFrBxBNBFKLFPSHCBNTDVRtB8BQaEUVANJjBzCJzCfzCAvBFdhBnBNHPArBOHFPIDKFwBGsBFOVU1BKNMJSZJTCHYJMNEFKAaGOJmBZJVNFLARfQNBAJRFLKPETLXCPJFNTJdb_BXdALLJbpBMLBJDJNdJNNT3CRHNNxBxBJTCjBTE1CsBnBCLK1B0CDmCFUdgBfYBsBNsBMQCiBDEFHEPFTBcHUAuBK0BBsBuBoCOI2BoCOeIkBeuCIGiBLkBGSDKWAsBIqCUgCHCPQPeAwBVwBASEaJGJWVODWEaFOhBUZeHFLRfbnBLpCOZqBpBFTETODUzBEnBWPBlBPLHBPJN_BrBbhBXPbATPJLL3BgBAMDYXcEkBYOAKTQnDYQkBJQAWQiBmCKEPUCaIQSYcSeCqBXcHIHH_BHZVfbX1BbFNdHdPXXPXxBqBdKlCGJFLCfLBHTLAlBFf","igBsFsDnCLzBbBMdGBUNcOGCKOKGQLSBALKIMHQMUBEGMLGCGmBYOCMDEEIqBQcVsBR6CCOQqBBqCBWnB6CYSKOKeFiBIgBqB2CCOIGQiBiBiDOMJQAOiBeUCSJKCWaQcASRgCMiBXyBIiBLOHaKgBxBmCC6CWkBUKSBCKSMCeUWgBuBiBmBJiBCOKIgBGKIOgBAUgBkBeuBEGDEHAFiBMgBAeLkBTYCiBWWqBKKaSCQYFMMcOKUAARKGeEKFEfLRAJONOCEDPJGFgBCAIIFCKICLUXNZEKEGOYQMHCYUDWGIcMB4BfOBMEMSAkBSQYsBKGaiBAFIKAcEEBKBBFKCMIGaDCIEBKMHWLJDMMWSEOQCqBKcYgBDWOSIYGFMQgBO8BAqBiBmBKSUGKMIAIPEEIYKgBYEGKEGIsCcIYoBeWCgBHYIeAOWOET9BAdyBPiBF0BEUBcL-BNsBZiBOKViBpBGxBIFOIc4B4B0BauBCaNMREKMMuBAqBGKEUOUHQGSKIMiBmBIqBAGIBOULQBOYSEMAoBLCEoCECEQEOSKEMC-BPQMsBAYKGDaDYIBJQBGKcGNJAFILUDKIGaMF-BQkCaDlBoBfBbMZEnBRpBTNnBHHHANIDeGSHkBrCuBlBGGGUIQWKyDT4BlBiB1BeZMVEJEzCgB5BSNORGnBKZDHGDGPYDmCTAFiCPgBjBqBRcRqBHUPUDQNiBVQTSDaPWZkBVajBcXGRClBILBDpBjBJhBPX7BXNPCHgBhBgBvCjB1DFAXfNfVVRL5BZlDzCJYbRPRRJfFlBPRXpBhBrBJRJLfClBUXALHZPTAdHRhBFnBpB9BZ5BpBFXGJBTI9BIbCZORGNATFTNFbYlBEGeNQBaPcxBChBoBrBEZYRKVJXXfJPLNDZAFFExBTxBQRCJHHzBHdOTArCbZPHGHiBJMhBfnBPNGFaHQRCTDNNPZ3BxBxC5BxBVdhBfEXLlBFtBjBRXIpBNjBQvBBhBYVSHGTWbnBfb9BBVdlBDXJPDPJFAYNKXV_BClBBRhBPPHVtBfNXVNHpBHATMdJtEM1BK1CFHFrEe7DhDzE2DjBOXSLCayBIeHeDkCGUkBUUCqG8EkDjCuDaHyD7EqE5CzC7DStD7DPfNPPNhBRdhBxBjBTVKTKBIJA3BJGFDBKLBFDHAALHBAHHGNFHEFRWZAdKtBDLTNhBNTTjBvBVHBGxBcXDlBNZQHBBHRJLPTFLIrB8B7BbmB68B0mDaECOMUGPAEMNGTDDKAEDJHEHHBQNhBEZLFCPqBUsRgBPfHACKJQW-BUEaNIERhBKs_BwjDDGPFIKOB","kewQ0QRjBNRRPjBThBlBvBhBdbRANMlBUbIXSdMRYNGNBUkCoBsCIaPmBHiBQ2BAUNIIqCDWAgBjB-BBSGGBOXIXWoByBkB8BKaAcKkBOeFSfgBCoBLUAMiBiBGOe2CBkBIKSGMHYAYDIaMC8BqCMEKAWyBEiCHeCIQYAMJoBCqBLFvCPvCerBEhBVNGAKHEvBTZETJ1BSNKLuBIMoBMMKOiBAYkBmBgB0BCIBEJAHmBMiBAiBLoBXaCmBMIOQsBOKaUGSaFMMgBIIWGKHBNKGmBEIFEXDTHJALONQCEDPLGHaCEEGBAIKFCMGCNWZPVADEKEGQaSOHCaUDaGIgBOB-BhBQBMEMUCqBSQayBMGcmBAFIMAeGGBKDBFKAOKGcBCIGBKOHYNLDCAMMYUEQUCuBKeamBDWOUKcGFMQOEEISEkBAeEuBkBqBOUUGOOIAIREEKaMWUOGCIMEIKyCgBIcuBiBYCkBJaKgBAQaQEVlCBXEH2BRoBF4BGWBgBNkCNyBZmBOKVoBvBI3BIFOIgBgC8B6Be2BAcPOTEMMM0BBuBIMEWQWJSGUMIMoBqBIwBAGKBOWLQASaSGOAsBNCEYA4BGEGSEOUKGOAmCPQOyBAaOIFcDaKBLSBGMgBGNJBHKLWDKIGeQFkCSqCeDpBIJaLMLDfQbErBRvBVPtBJHJCPIBgBGWFoB1C0BpBIIEWKSYK-DR-BnBoB7BiBbOZELG5CkBhCWNOTItBMbDHGDGRcDkCVKCAHqCPkBnBwBReTUFcBWRYDQPmBVSVUDeRaboBZelBgBZGTEpBILBFtBnBJlBRZNJ1BRNREJiBlBkB3CjBhEFAbjBNjBXZ1CrBtD9CLafTPTTLjBFpBRTbtBlBvBNTJDFFMNKpBsBViBVQRcNIJqBCeHYxBiCHYbaHMb8CO6BJgBEGrCDrBCZIjCJNG1ChBtBFXHFHHtBRdBdX7BCbF3BJNFTGbYdAPVdPfHpCZbLjBLNxBNnD1BfHdCZFjBRbAvBNpBBjBNjBETB1BX5CPpCTTJfZJBDvBKzBARrBzDxBtCYfIZWrBBbN_BBvCOjBOH4BHGJGBItBNnBUzBDlBeXSHIXSRGLpBjBdjCBXfrBDZLTDRJDBaNMZZnCCpBFRjBRRJZxBjBNZZPFtBHBXOfL9EK7BM_CHDoOJgEvF2EhD_CpESqB-0BmuDQMSCCOOWGRAEMNIVDDMACFJJEFFABDUNnBEbNFCRuBQg4BgrDDCAENBBHDEMMMD","if6U0STnBPRTPnBVjBnB3BlBfdTANOpBWdKZWhBMRaNGPBWqCuB0CKcRoBFmBQuBCiBNKKwCDWAmBlBiCBUGGAObKXasB0ByB2CCmBMoBQeAKJOdgBCsBLWAMmBmBiBwCIcDmBKMUGMJaCaFKcHWduBPKvCpBdf5BuBCgBZYKiBNeJgCbNRTRHFHEHXRlDgBLWEKUQCkBaamB4BoBuBJoBCQMMmBIMKQmBCYmBqBmB4BCIDEHAJqBOmBCkBNqBXeCqBMIQSyBMKeWEWeHMOkBQMQCKDBTMImBEMHClBBJJLALQPQCGDTNIHcCEEIBAIKFCMICNYFFXJXAFEMGIQcUOJEcWDcGIiBQAkCnBQBOEOWCsBUSe2BMGgBqBAHKOBgBGGBMBDHMCQKGgBBCIEBGMGEHYPLDCAOOaWEQUEyBMiBeoBDYOWMeEACFOSQECGWGmBBiBEyBmBuBOWYIOOIAITGEKeOYUOGEIOEIM6CgBKewBkBcEmBLeKiBASaQEXpCBZEH8BVqBFaAiBGaDiBNqCR2BdoBQMZqBzBI7BCFGAQIkBkCiC-BiB6BCOBQRQTEMOQ4BByBIMEYSYJUIWMIMsBiBCOG0BAGKBQYNSBSeWEOAKFmBJBEECaB-BGEGSEQWMGQAQH6BJUOQCkBBcOIHgBDIGUEBLUBECDEIGgBGFJHBBHKLYFMKGeQDqCQgBKGIsBODtBIJcNMLDjBQdEvBTzBXRxBHHLAPKDkBGWHqB7C4BtBIGGaKScMoEXaVoBVsBjCkBdMbGLEjDoBnCWPQVGvBMfDHIFGTIBBHPTnBlBVlBL1BvBxBdRZdT3BPdFfbdLTJnBHhCRjBXdAJSbKfBNLVVZMhBP_BSjCStBebIZ2BnCGZAhBIrBQJSdgBbQb-B9BELLlBClBalBJnBTVAlBHTpBHxBxBnCfnCxBFbINBZGpCMfAdUXERCXHXPFjBcVGXAKkBRSBgBJYJKxBAJCJIPeNM1BETOLQTMbLddlBLTNPFfAFFE7BJbCFFBALHNQTENJH9BJjBQXA7ChBfRJIJoBLOnBlBxBRPGFeLUTCZDPPTfhC7BjDlC7BbTZPNLBZIdPtBH3BpBTdIxBRrBU5BBnBebUHGJCPUTGNvBlBDPb5BDZjBtBFbLVDTLDDECYPMbbtCErBDVnBTRLb1BnBPZbRHxBJBZQhBLrFOhCOnDHEwPFsE9FmFrDlD1EWqBm-Bw3DGQOGSAEQOYITAEMPIVDFOACFLJGHJAADUPpBEdNHCQwhCo0DDACGRDBFBCMOOD","6diFuKxBD7BdBQhBGAWPeQICMQKGULUBBAENIKOHQOYDEIONGCIsBYQEOFEEKwBSeXyBN6BDsBCQUuBA0CDYZ0BPwBcUMQKiBFmBKiBwBgDCSKGSmBoBsDQOJSAOmBiBWEUNMCYcSgBCURoCOmBb4BKmBFOFCJcMmB1BuCEmDYmBYMSBEKUOCiBYYkByBmBsBJkBEQMKiBGMKOiBCYmBkBiB0BCIBEJAFoBMiBCiBLoBVaCoBMGOQuBMMcUEUaHMOiBQKOCIDARKGkBCKFChBLTALOPQCEDPLGHaAEGIBAGIFCMICNWZNVAFEMGGOcSMHEYUBaEIgBOBgCjBODOEMUCqBUQcyBMGcmBAHKMAeGGBMDDFMCOKEcBCIGBKOFYPLDCAMOYUEQUCuBMeckBDYQUKcGFMOQECIUEkBBeCwBkBqBMWWGMOIAIREEKaMYUOGEGKEIK0CcKcuBiBaCiBLcKgBBQaQEXlCBXEH2BToBF4BEYDeNmCPwBdmBOMXmBvBG3BIFQIgB-B-B6BgB0BAcNOTGMMO0BBuBIKEYSUJUIUKIOmBqBIwBBGKBOYLQBSaSGOAsBPCEYB6BGCGSCQWKEOAmCTSOwBAcMGFeDaIBLSBGKgBGHHFBBHKLUDMIGcQDkCOsCcFpBIJaNMLDfObErBTvBVPtBHHJAPIBiBGUHmB3CyBpBIGGWKSaK8DX-BpBoB9BgBbMbEJE9CiBhCWNOVGrBKdDHIFGRGBBHNPlBjBVjBJxBtBrBbRXZRzBPZFdZbLRJjBH9BPhBVZBJSZIdBNLRTXKfP5BQ_BQpBcbIXwBjCGXBdIpBOHQdeZOZ4B5BELJhBAjBWbCNJdRTBjBHRnBHrBrBjCbhCtBHZILBXGjCKfAbUdCdDPDHPDRlBTtCLNjBblBhD1C_Bd1BrBnBRZnBXnB1DF1BFPdFZEd4B1ByBZmBdQzBGrBoCJYZjBpBVnBnBLtB9CzCLF1BJ1Bf1BLPTRFjBKPQJEZFVAxBOvBChBrBFZLRDRLFAcNKbXnCEpBDTjBRRLXzBjBNZZPHtBJBXQfL9EQ9BO_CFMsODiErF8EnD7CpEW9DpETjBNRRNnBThBlBxBffbRANOlBUbKVUfKPaNGJBFCTaRKTWFAVLLCRnBClBNzCP7BXjBPhCJNLCZ9BrB3BCHjCfRLkC-R8FlBXHNRJZhBhBbFNCTDNnBTtBJXEXcAgBPWBSS0BC8BKuBSwBYGMSWKAKKEcTsBQaE4BfE3BEJSNKRFZqB4lC84DMGSACOOWGTAGOPGVDDMACFJHEHHAADSNnBEbLFCRuBe-iB-2DGHDJFGHHKABJVBDEDOIaFOOYGWIPQuoCs1DCGPDBFBCKOODBH","2f4W2BRDPRXLJCPKAQfgBJUDSAaDgBdSXLtBFVAZKbRhBJFMQSWwBqBSkBmBKFKGUCWWcCASLWMGCKMIEOHQNGIMFMOgBJEAGiBSaCImBOWRmBNsCQwBAgCDSdsCUQIMKaFcIamBqCAMFBrBKTKfLxBfNZhBjB3B7BPNFCLYGmBmBuBKUOMUsBNoBVWGqBFCDM3BrBdHhBVRVxBlBZHNCCKNIXJTCJIPgBVQDIC4CSWxBkBXgBAQIEIMGBCGBGEEEDGKBYlBMLIXkBTMDGKgBBsBEYBWc4BWYqBcKuBPgBVKHIAOYoBES6BWMawBmBMUqC0BagBHqBGYMGsBCgBaQaoBSSCQHCNQfoBLsBZMVL5BOXCLVdDNGNQZAlBuBUYAqBQaA0BO6BuBQUQkBcUMFKZSTWLQAmBUFeKaAaHeRUEeSSkBIIWQCOUDKKYWKIFBJmBGEFERJdKNQANJGFcEAEGDCKGAJSTLVEiBcKFCSQBUEGYMBwBbUCKOCgBOOWkBKEciBAWEEAKBDFIAMIEWBCGEBIKFSJHDMKSQCMOCkBKWUcBSSkBGDKMcMyBAkBagBKWaKGAGNEEGUKsBiBgCWIWiBYUCcHUGYAOSaEKMaCwBhBQFKJaEMDKLAJDCQPqBFcXkBHkBIUBGGIDEIIEFGEEKEGBAGFCOSMoBAiBGICSMQFOGQIGKegBGmBBEIBKSJMAOUOCsBLCE8BCEGMCMQICgCNOKkBAUKcHUGBHOBGIWELNIHQDIGGWMD0BK6BWDfiBZDZKVEhBPhBPLjBFFHCLGDYGQFehCmBhBGGMeUI-CRwBfcvBaVITGtCcxBQLKPEhBIVBFKRUD6BRAF6BNafiBNYPkBHQNSDqBdMRmBPSXeTWdYVK7BjBdHdNRzBTLNcjBalCfhDDAVZLbhBbxBV1ClCHU1BlBbDdLPTjBd1BNJbAfQVCJHVNPAZFNdFjBhBxBVzBjBDTGHClCIXAVOVAjBPHLbP7BlBfbpC_BxBXnBhBdLTdRf5CH1BXDRCXsBpBmBTcVMnBGnBoCTbfPddJjBvCjCnBHpBXnBJNNNDZGTQjBDlBMlBAZhBPvBHDAWLITT1CCPbNLHTnBbLRTLFjBFBRMZH3DMtBKpCDHFjBxElG3F7I6EJqBVuBBMGaHKCIFAJSLGhBNLXbTHTJDHRhBTHNNHTZZTFlBdPVDfAHJJBXErBFkBkjCg6CEUeJcPOAQJKIUPSXOFLHZGVMVHDCIKAQhCae8mCm-CWEOcENACKJCVMBJHEFFBOLdEZHNkBaysBw8CBFDEHFIAAHVCBKGUDMOiBILCrBKipCw7CBGPFIKKD","khBoGoCXFTVXNTARMCQFKJEfkBPuBCiBFqBGAOaGWFmBLQO6BBOfIAWPeOGEMQKGSLUDBCENIKOHQOYDEIONGCGsBYOEODECKwBScXyBL4BFqBCQUuBAyCDWnBkDaSMQMiBFkBIiBwB-CCQKISkBmBqDSMLSAQmBgBWEUNKCacSeAURmCOmBZ4BKkBHODCJcMkB1BsCEkDYmBYMSBEISOEiBYWiByBmBqBJkBCQMIiBIMIOiBCWkBmBiByBCGBGHAHmBOgBAiBLoBTaCmBMGOQsBMMaUESaFMMgBQKOCIDARKGiBEKHEhBLRBLQPQCEDRLIFiBCAIKFCMGALWZNVAFEMGGOaSMHEYUDaGIeOB-BjBOBOEMSCqBSQcwBMEcmBAFKMAcEGAMDDFKCQIEeDCIEAKMFYNLDCAMMYUEQSEsBKeckBDYOSKcGFOQOCCIUEkBBcCuBiBqBMWUGOOIAIREEIaMWUOEEIMEGIyCeKasBgBaCiBJcIeAQYkBEMQiBC-BtBUDELIDiBIQFMRALFEWV2BHkBduBJuBKaBIGKDGKKEHIEGOGIDAIJEUWQyBBuBIKEWQWHSGUMIMmBqBGwBAGIBOWLQBQaUEOAqBPCGWB6BECGSEOUKEQAiCRSMwBAaMGFcDaIBLSBGKeGLJBHKLUDKIIcOFiCQsCaFnBIJaNKLDfObEpBTtBVPtBHFJANIDgBGUHmBzCyBrBGGGYKQYK8DX8BpBmB7BebMZEJE7CiB_BUNQVErBKbDHIFGPGDBHNPlBhBThBLxBrBpBbRVXRzBPZFdZZJRJjBH7BPfVZBJSZIbBNLRTXKdP5Ba5CGNcZGXuBhCGXBdKnBhB9BNLTCtBOLDNLZFTGZQvBCtBMNKZEHQAWN-BAUFIPErBDrBO3BDdMJLDXERWfCPZbPfJnCZZNjBJLMzBLrBpBjBbpBBjBKZJXS3BEbWdOLgBHKlBuBXuBJBuBGOeAOESOiBKcaSKMAqBnBwBBMLWhBMDsBAIJIVCbQPHfoBFgBZRlBVrCtBpBjB9CzC9Bd1BrBlBPZnBVnBzDF1BFNdFXCb4B1BwBZmBbQzBGzB-CZhBnBXlBlBNrB5CxCNFxBJ1BdzBNRRRFhBKNOLGXFVAxBOtBAhBpBFXLTDPJFAaNMbXlCEnBDTjBRPLXxBjBPXXPJtBHAVQfL5EO7BO9CFJFxB7F9HrHrLoGJaBcTeJcBQIgBJOCKFANWRKJBfRNdNLXNJZDFHCJVrBbLPRLZffbFLBjBnBRbHnBCJNNDdI3BHoBy_B2zDAWECGDiBFkBVQAWLOKaTWfSHPJhBIbObHDCKMBUzCiBqBskCi5DMESACQOUGRAEMNGVBDKAEFLHEHFABDSNlBGbNFCRuBesiBm3DGHDHFGHHKABJVBDEDOIaFOOWGUINQgnC01DCGNDBFDEMKMBBH"],{open:()=>{backToQuiz=true;return open()},on:()=>on,drop});
H.kind('cai',{
  clean:o=>o&&Number.isInteger(o.n)?oldRoute.clean(o):
    o&&/^[1-9]\d{5}$/.test(String(o.r))?{room:String(o.r),resume:o.seat===1}:
    ['country','era','city','turn','year','order','mix'].includes(o?.play)&&Number.isInteger(o.s)&&o.s>0&&o.s<2147483647&&(o.pts==null||Number.isInteger(o.pts)&&o.pts>=0&&o.pts<=5000) ? {play:o.play,area:o.area,seed:o.s,foe:o.pts,level:[1,2,3].includes(o.lv)?o.lv:2}:
    ['home','duel','country','era','city','turn','year','order','mix','today','review'].includes(o?.play)?{play:o.play,area:o.area,level:[1,2,3].includes(o.lv)?o.lv:0}:null,
  open:o=>{if(o.n){backToQuiz=false;arcade.drop();return oldRoute.open(o)}return arcade.enter(o)}
});
const sheet=document.createElement('style');sheet.textContent="/* 大图保留原来的山川、海水和纸纹。题签与工具沿用猜年份的字级和色值。 */\n#atlas-quiz{--gold:#e2c482;--iv:#f7efdc;--quiet:#d4cebb;--line:rgba(226,196,130,.38);--ink:#0a1120;position:absolute;inset:0;z-index:41;overflow:hidden;isolation:isolate;color:var(--iv);font:500 17px/1.5 var(--read,serif);font-variant-numeric:tabular-nums;outline:none;user-select:none;-webkit-user-select:none;touch-action:manipulation}\n#atlas-quiz *{box-sizing:border-box}\n#atlas-quiz [hidden]{display:none!important}\n#atlas-quiz :is(h2,p,small,b,i,strong){margin:0;padding:0;font-style:normal}\n#atlas-quiz h2{font:900 38px/1.32 var(--display,serif);letter-spacing:.035em;color:var(--iv)}\n#atlas-quiz button,#atlas-quiz input{appearance:none;border:0;border-radius:0;background:none;color:inherit;font:inherit;text-align:center;cursor:pointer;letter-spacing:inherit;padding:0;transition:background-color .18s,color .18s}\n#atlas-quiz button:disabled{opacity:.52;cursor:default}\n#atlas-quiz :is(button,input):focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n#atlas-quiz :is(button.soft,button.gold,input:not([type=range])){padding:7px 22px;border:1px solid rgba(226,196,130,.53);min-height:46px;font-size:17px;line-height:1.3;background:rgba(11,21,38,.7);font-weight:700}\n#atlas-quiz button.gold{color:#0b1526;background:var(--gold);border-color:var(--gold)}\n#atlas-quiz .blue{color:#abd2eb}\n#atlas-quiz .white{color:var(--iv)}\n#atlas-quiz .aq-x{position:absolute;z-index:8;top:16px;right:17px;width:44px;height:44px;background:rgba(9,15,29,.82);border:1px solid var(--line);color:#e4dcc8;display:grid;place-items:center}\n#atlas-quiz .aq-status:not(:empty){position:absolute;z-index:9;bottom:6%;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--iv);max-width:92%;width:max-content;padding:10px 17px;box-shadow:0 0 0 1px var(--line)}\n#atlas-quiz .aq-edge{position:absolute;inset:0;display:flex;align-items:center;overflow-y:auto;overscroll-behavior:contain;background:linear-gradient(90deg,rgba(7,13,25,.99) 1%,rgba(7,13,25,.95) 21%,rgba(7,13,25,.82) 33%,rgba(7,13,25,.34) 47%,transparent 67%);scrollbar-width:thin}\n#atlas-quiz .aq-leaf{width:clamp(350px,34cqw,515px);margin:auto 0 auto clamp(40px,7.5cqw,155px);padding:35px 0;animation:aq-in .45s ease-out}\n#atlas-quiz .aq-leaf h2{font-size:clamp(40px,min(5.5cqw,9cqh),88px);letter-spacing:.1em;font-weight:800;line-height:1.23;color:var(--iv);text-wrap:balance}\n#atlas-quiz .aq-brand{display:flex;gap:20px;align-items:center;color:var(--gold);letter-spacing:.18em;font:600 clamp(16px,1.33cqw,24px)/1.4 var(--read);margin-bottom:11px}\n#atlas-quiz .aq-era{font-size:.87em;letter-spacing:.1em;opacity:.88}\n#atlas-quiz .aq-list{display:flex;flex-direction:column;margin-top:clamp(22px,5.5cqh,72px);max-width:445px}\n#atlas-quiz .aq-tab{position:relative;display:flex;align-items:center;gap:clamp(15px,1.55cqw,30px);min-height:clamp(72px,10.2cqh,108px);padding:10px 0;text-align:left;width:100%}\n#atlas-quiz .aq-tab+.aq-tab{border-top:1px solid rgba(226,196,130,.21)}\n#atlas-quiz .aq-tab>svg{width:clamp(33px,3.3cqw,54px);height:auto;flex:none;filter:drop-shadow(0 2px 2px #030713)}\n#atlas-quiz .aq-tab>span{flex:1;padding-right:20px}\n#atlas-quiz .aq-tab:after{content:\"\";position:absolute;right:6px;top:50%;width:9px;height:9px;transform:translateY(-50%) rotate(45deg);border:solid var(--gold);border-width:1.5px 1.5px 0 0;opacity:.72;transition:right .25s}\n#atlas-quiz .aq-tab strong{font:800 clamp(22px,min(2.08cqw,3.5cqh),35px)/1.3 var(--display);letter-spacing:.09em}\n#atlas-quiz .aq-tab small{display:block;font-size:clamp(15px,1.23cqw,20px);line-height:1.6;color:var(--quiet);margin-top:3px}\n#atlas-quiz .aq-tab:last-child strong{color:var(--gold)}\n#atlas-quiz .aq-desc{font-size:18px;color:var(--quiet);line-height:1.6;margin:18px 0}\n#atlas-quiz .aq-sub{font-size:15px;color:#c4bfae;margin-top:1.1em;line-height:1.6}\n#atlas-quiz .aq-pick{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:30px 0 16px}\n#atlas-quiz .aq-mode{padding:11px 4px;background:#0a1221bb;border:1px solid #e2c48238;font-size:18px}\n#atlas-quiz .aq-mode[aria-pressed=true]{border-color:var(--gold);background:#e2c4821f;color:#f5d79a}\n#atlas-quiz .aq-create,#atlas-quiz .aq-ready{width:100%}\n#atlas-quiz .aq-join{display:flex;gap:10px;padding-top:22px;margin-top:26px;border-top:1px solid var(--line)}\n#atlas-quiz .aq-join input,#atlas-quiz .aq-invite input{width:0;flex:1;cursor:text;font-size:21px;color:var(--iv);padding:6px 8px;min-width:0;letter-spacing:.11em}\n#atlas-quiz .aq-invite input{width:100%;font-size:15px;letter-spacing:0}\n#atlas-quiz .aq-join input::placeholder{color:#d4cebb;letter-spacing:0;font-size:16px}\n#atlas-quiz .aq-code{font:800 clamp(50px,5.4cqw,74px)/1.15 var(--display);letter-spacing:.12em;color:#f1d59d}\n#atlas-quiz .aq-invite{margin-top:20px;display:flex;align-items:center;gap:18px}\n#atlas-quiz .aq-invite canvas{display:block;width:126px;height:126px;max-width:35%;object-fit:contain}\n#atlas-quiz .aq-invite .aq-desc{margin-top:0}\n#atlas-quiz .aq-map,#atlas-quiz .aq-layer{position:absolute;inset:0;touch-action:none;cursor:grab}\n#atlas-quiz .aq-map.placing{cursor:crosshair}\n#atlas-quiz .aq-map:active{cursor:grabbing}\n#atlas-quiz .aq-layer{pointer-events:none;overflow:hidden}\n#atlas-quiz .aq-dot{position:absolute;left:0;top:0;width:0;height:0;will-change:transform}\n#atlas-quiz .aq-dot svg{position:absolute;top:-32px;left:-32px;width:64px;height:64px;filter:drop-shadow(0 1px 2px #101522)}\n#atlas-quiz .aq-dot.pin svg{top:-45px;left:-16px;width:32px;height:48px}\n#atlas-quiz .aq-dot.foe svg{color:#8bc2eb;transform:scaleX(-1)}\n#atlas-quiz .aq-dot b:not(:empty){position:absolute;top:-17px;left:32px;width:max-content;font:800 23px/1.4 var(--read);color:#ffe3a4;max-width:34cqw;paint-order:stroke fill;-webkit-text-stroke:3.3px #111929;text-shadow:0 1px 4px #01081a}\n#atlas-quiz .aq-dot b.flip{left:auto;right:32px;text-align:right}\n#atlas-quiz .aq-layer>svg{position:absolute;width:100%;height:100%;overflow:visible}\n#atlas-quiz .aq-layer path.shade,#atlas-quiz .aq-layer path.route{fill:none;stroke:#131d2b;stroke-width:4}\n#atlas-quiz .aq-layer path.route{stroke:#fff0c9;stroke-width:2.2;stroke-dasharray:6 5;animation:aq-draw .9s ease-out}\n#atlas-quiz .aq-layer path.route.foe{stroke:#90d4ff;stroke-dasharray:3 4;stroke-linecap:round}\n#atlas-quiz .aq-top{position:absolute;inset:0 0 auto;pointer-events:none;display:flex;justify-content:space-between;align-items:flex-start;padding:22px 90px 65px 30px;gap:20px;background:linear-gradient(180deg,#080f1edf,rgba(9,15,29,.7) 38%,rgba(9,15,29,.36) 65%,transparent);text-shadow:0 1px 5px #0a1120}\n#atlas-quiz .aq-info h2{display:flex;align-items:center;margin-top:5px}\n#atlas-quiz .aq-count{display:flex;align-items:baseline;flex-wrap:wrap;gap:19px;font-size:17px;font-weight:600;color:var(--gold);line-height:1.4}\n#atlas-quiz .aq-count b{font-size:20px;color:#f0d296}\n#atlas-quiz .aq-count span+span{color:var(--quiet)}\n#atlas-quiz .aq-tip{font-size:17px;text-shadow:0 1px 4px #040912,0 0 2px #040912;line-height:1.6;margin-top:3px;color:var(--iv)}\n#atlas-quiz .aq-link{pointer-events:auto;margin-left:20px;color:#ffdea0;text-decoration:underline;text-underline-offset:5px;padding-bottom:8px}\n#atlas-quiz .aq-flag{max-width:70px;max-height:44px;object-fit:contain;margin-right:14px;box-shadow:0 0 0 1px #f6d89888}\n#atlas-quiz .aq-score{text-align:right;flex:none;display:grid;color:#f9e5bd;font-size:21px;font-weight:700}\n#atlas-quiz .aq-clock{color:var(--iv);font-size:30px}\n#atlas-quiz .aq-bar{position:absolute;touch-action:manipulation;bottom:0;left:0;right:0;display:flex;align-items:center;justify-content:space-between;gap:22px;padding:48px clamp(24px,4cqw,78px) 26px;min-height:138px;background:linear-gradient(transparent,rgba(10,18,34,.96) 38%,#0b1526 67%);animation:aq-in .25s ease-out}\n#atlas-quiz .aq-choices{display:flex;gap:16px;width:100%;max-width:1320px;margin:auto;justify-content:center;align-items:center}\n#atlas-quiz .aq-choices.countries{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));align-items:stretch}\n#atlas-quiz .aq-answer{display:flex;align-items:center;text-align:center;line-height:1.35;gap:12px;min-height:62px;padding:8px 20px;font-size:clamp(19px,1.9cqw,28px);font-weight:700;background:#0b1628a6;border:1px solid #e2c4827a}\n#atlas-quiz .aq-answer span{flex:1}\n#atlas-quiz .aq-answer i{font-size:.74em;color:var(--gold);font-weight:500}\n#atlas-quiz .chosen{border-color:var(--gold);background:#e2c4822b;opacity:1!important}\n#atlas-quiz .aq-ok{min-width:165px}\n#atlas-quiz .aq-reset{min-width:124px}\n#atlas-quiz .aq-actions{display:flex;gap:12px;flex:none;align-items:stretch}\n#atlas-quiz .aq-actions button{min-width:115px}\n#atlas-quiz .aq-leaf .aq-actions button{width:auto;flex:1;min-width:0;padding-inline:6px}\n#atlas-quiz .aq-heads{display:flex;justify-content:flex-end;gap:15px;color:var(--gold);font-size:16px;padding:15px 2px 0}\n#atlas-quiz .aq-heads span{text-align:right;min-width:2.55em}\n#atlas-quiz .aq-story{position:absolute;display:flex;align-items:center;gap:1px;top:24px;right:90px;background:rgba(8,15,30,.84);box-shadow:0 0 0 1px var(--line)}\n#atlas-quiz .aq-story .aq-year{padding:8px 15px;min-height:42px;font-size:18px;color:var(--quiet)}\n#atlas-quiz .aq-story .aq-year:hover{color:var(--iv);background:#e2c48221}\n#atlas-quiz .aq-story .aq-year[aria-pressed=true]{color:#f4d99b;box-shadow:inset 0 -2px var(--gold);background:#d2b47a19}\n#atlas-quiz .aq-earned{display:grid;row-gap:6px}\n#atlas-quiz .aq-row{display:flex;align-items:baseline;gap:22px;font-size:22px;line-height:1.35}\n#atlas-quiz .aq-row strong{color:var(--gold);font-size:1.12em}\n#atlas-quiz .aq-row:has(b){font-size:18px}\n#atlas-quiz .aq-row b{min-width:2em;font-size:.92em}\n#atlas-quiz .aq-track{position:relative;flex:1;margin:0 15px;height:65px}\n#atlas-quiz .aq-track input{width:100%;height:42px;margin:0;background:repeating-linear-gradient(to right,#e6ddc378 0 1px,transparent 1px calc((100% - 1px)/var(--steps,151))) center bottom 10px / calc(100% - 15px) 8px no-repeat;touch-action:none}\n#atlas-quiz .aq-track input::-webkit-slider-runnable-track{height:1px;background:var(--quiet)}\n#atlas-quiz .aq-track input::-webkit-slider-thumb{appearance:none;width:16px;height:16px;border-radius:50%;background:var(--gold);margin-top:-8px;border:2px solid #152137;box-shadow:0 0 0 1px var(--gold)}\n#atlas-quiz .aq-ticks{position:absolute;left:8px;right:8px;color:var(--quiet);font-size:14px;top:38px}\n#atlas-quiz .aq-ticks span{position:absolute;transform:translateX(-50%)}\n#atlas-quiz output{font-size:40px;font-weight:800;color:#f5d99c}\n#atlas-quiz .aq-countdown,#atlas-quiz .aq-confirm{position:absolute;inset:0;z-index:12;display:grid;place-items:center;background:var(--ink);font-size:75px;color:var(--gold)}\n#atlas-quiz .aq-confirm{background:#040916ab;font-size:18px;color:var(--iv)}\n#atlas-quiz .aq-card{width:min(400px,92%);text-align:center;padding:25px;background:#0c1527;border:1px solid var(--line)}\n#atlas-quiz .aq-card p{margin-bottom:22px}\n#atlas-quiz .aq-card button{margin:5px 4px;padding-inline:12px}\n#atlas-quiz .aq-total{font-size:24px;color:var(--quiet);line-height:1.15;margin-top:12px}\n#atlas-quiz .aq-total b{font-size:clamp(46px,5cqw,80px);color:var(--gold);font-weight:800}\n#atlas-quiz .aq-total b.blue{color:#a5cbe5}\n#atlas-quiz .aq-history{margin:18px 0 28px}\n#atlas-quiz .aq-item{width:100%;text-align:left;display:flex;align-items:center;gap:15px;border-top:1px solid #e2c4824a;padding:10px 2px}\n#atlas-quiz .aq-item i{color:var(--gold);font-size:.85em}\n#atlas-quiz .aq-item small{flex:1;color:var(--quiet);font-size:.88em}\n#atlas-quiz .aq-item b{text-align:right;min-width:2.2em;font-size:1.08em}\n#atlas-quiz:not([data-page=menu]) .aq-leaf h2{font-size:clamp(34px,4.4cqw,65px)}\n#atlas-quiz:not([data-lang=zh]) :is(h2,strong,.aq-brand){letter-spacing:0}\n#atlas-quiz:not([data-lang=zh]) .aq-leaf{width:clamp(352px,37cqw,560px)}\n#atlas-quiz:not([data-lang=zh]) .aq-brand{gap:12px;font-size:17px}\n#atlas-quiz:not([data-lang=zh]) .aq-answer{font-size:clamp(16px,1.6cqw,24px);padding:7px 11px}\n#atlas-quiz:not([data-lang=zh]) .aq-item{gap:10px;font-size:16px}\n#atlas-quiz[data-lang=ko] *{word-break:keep-all;overflow-wrap:anywhere}\n#atlas-quiz:not([data-lang=zh]) .aq-actions button{min-width:90px;padding-inline:13px}\n@media (hover:hover){\n #atlas-quiz button.soft:hover:not(:disabled),#atlas-quiz :is(.aq-item,.aq-mode,.aq-answer,.aq-x):hover:not(:disabled){background-color:rgba(226,196,130,.15);color:#ffe3a4}\n #atlas-quiz button.gold:hover:not(:disabled){background:#f4dba2}\n #atlas-quiz .aq-tab:hover strong{color:#ffe1a6}\n #atlas-quiz .aq-tab:hover:after{right:0;opacity:1}\n}\n@keyframes aq-in{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:none}}\n@keyframes aq-draw{from{stroke-dashoffset:70}to{stroke-dashoffset:0}}\n@container (min-width:680px){\n body.atlas-globe #stage>canvas:is(#mp,#ws,#ln,#dy,#fg){translate:18cqw 0}\n}\n@container (max-width:1000px){\n #atlas-quiz .aq-edge{background:linear-gradient(90deg,#080e1b 0%,#080e1bf7 24%,#080e1bae 44%,transparent 83%)}\n #atlas-quiz .aq-leaf{margin-left:5cqw}\n #atlas-quiz .aq-actions{gap:8px}\n #atlas-quiz .aq-actions button{padding-inline:12px;min-width:95px}\n #atlas-quiz .aq-answer{padding:6px 10px;gap:6px}\n #atlas-quiz .aq-choices{gap:10px}\n #atlas-quiz .aq-row{gap:12px;font-size:18px}\n #atlas-quiz .aq-bar{padding-inline:24px}\n #atlas-quiz .aq-top{padding:17px 80px 48px 24px}\n #atlas-quiz .aq-info h2{font-size:31px}\n}\n@container (max-width:679px){\n body.atlas-globe #stage>canvas:is(#mp,#ws,#ln,#dy,#fg){translate:0 -17cqh}\n #atlas-quiz .aq-edge{align-items:end;background:linear-gradient(180deg,transparent 0%,rgba(8,14,27,.07) 17%,#080e1bef 43%,#080e1b 61%)}\n #atlas-quiz .aq-edge .aq-leaf,#atlas-quiz:not([data-lang=zh]) .aq-leaf{margin:auto auto 0;width:100%;padding:50px clamp(20px,7cqw,44px) max(3cqh,env(safe-area-inset-bottom))}\n #atlas-quiz .aq-leaf h2{font-size:clamp(34px,11.8cqw,54px)}\n #atlas-quiz .aq-list{margin-top:2.6cqh;max-width:100%}\n #atlas-quiz .aq-tab{gap:4cqw;min-height:clamp(64px,8.65cqh,88px);padding:10px 0}\n #atlas-quiz .aq-tab strong{font-size:21px}\n #atlas-quiz .aq-tab small{font-size:14px;margin-top:2px;line-height:1.4}\n #atlas-quiz .aq-tab>svg{width:32px}\n #atlas-quiz .aq-brand{margin-bottom:5px;letter-spacing:.08em}\n #atlas-quiz:not([data-lang=zh]) .aq-brand{font-size:14px}\n #atlas-quiz .aq-edge .aq-era{letter-spacing:0}\n #atlas-quiz .aq-x{right:10px;top:10px;width:40px;height:40px}\n #atlas-quiz .aq-top{padding:14px 14px 54px 16px;display:block}\n #atlas-quiz .aq-count{font-size:14px;gap:12px;padding-right:37px}\n #atlas-quiz .aq-count b{font-size:16px}\n #atlas-quiz .aq-story{right:auto;left:15px;top:112px;max-width:calc(100% - 30px);width:max-content}\n #atlas-quiz .aq-story .aq-year{padding:5px 12px;font-size:16px;min-width:0;flex:1}\n #atlas-quiz .aq-tip{font-size:15px;max-width:95%}\n #atlas-quiz .aq-info h2{font-size:26px;margin-top:7px;max-width:94%}\n #atlas-quiz .aq-score{display:flex;width:100%;text-align:left;font-size:16px;margin-top:4px;line-height:1.3;gap:22px}\n #atlas-quiz .aq-clock{font-size:18px}\n #atlas-quiz .aq-dot b:not(:empty){font-size:18px}\n #atlas-quiz .aq-flag{max-height:31px;max-width:48px}\n #atlas-quiz[data-page=result]:has(.aq-story) .aq-top{padding-bottom:105px}\n #atlas-quiz .aq-heads{gap:9px;font-size:14px}\n #atlas-quiz .aq-bar{min-height:114px;gap:14px;padding:45px 16px max(19px,env(safe-area-inset-bottom));flex-direction:column;justify-content:flex-end}\n #atlas-quiz .aq-choices{gap:9px}\n #atlas-quiz .aq-choices.countries{grid-template-columns:repeat(2,minmax(0,1fr))}\n #atlas-quiz .aq-answer{min-height:52px;font-size:18px;padding:6px 10px}\n #atlas-quiz .aq-dot svg{width:44px;height:44px;top:-22px;left:-22px}\n #atlas-quiz .aq-ok,#atlas-quiz .aq-reset{flex:1;min-width:0}\n #atlas-quiz .aq-actions{width:100%;gap:8px}\n #atlas-quiz .aq-actions button,#atlas-quiz:not([data-lang=zh]) .aq-actions button{flex:1;padding-inline:4px;min-width:0;font-size:15px}\n #atlas-quiz .aq-actions button.gold{flex:1.14}\n #atlas-quiz .aq-row,#atlas-quiz .aq-row:has(b){font-size:16px;gap:10px}\n #atlas-quiz .aq-earned{width:100%;row-gap:4px}\n #atlas-quiz .aq-row strong{margin-left:auto}\n #atlas-quiz .aq-choices:has(.aq-track){display:grid;grid-template-columns:1fr 1fr}\n #atlas-quiz .aq-track{grid-row:1;grid-column:1/3;margin:0 8px}\n #atlas-quiz .aq-track .aq-ticks{font-size:12px}\n #atlas-quiz output{font-size:29px;text-align:center}\n #atlas-quiz .aq-desc{font-size:16px;margin:12px 0}\n #atlas-quiz .aq-item{gap:9px;font-size:16px;padding:8px 0}\n #atlas-quiz .aq-join button.soft{padding-inline:13px;font-size:16px}\n #atlas-quiz .aq-pick{margin-top:18px}\n #atlas-quiz .aq-mode{font-size:16px}\n #atlas-quiz .aq-status:not(:empty){top:10%;bottom:auto}\n}\n@container (max-height:620px){\n #atlas-quiz .aq-edge .aq-leaf{padding-block:20px}\n #atlas-quiz .aq-tab{min-height:54px;padding:6px 0}\n #atlas-quiz .aq-list{margin-top:12px}\n #atlas-quiz .aq-tab strong{font-size:20px}\n #atlas-quiz .aq-tab small{font-size:14px;line-height:1.3}\n #atlas-quiz .aq-leaf h2{font-size:36px}\n #atlas-quiz .aq-leaf .aq-brand{font-size:14px;margin-bottom:6px}\n #atlas-quiz .aq-top{padding-top:10px;padding-bottom:25px}\n #atlas-quiz .aq-bar{padding:30px 12px 10px;min-height:88px}\n #atlas-quiz .aq-info h2{font-size:23px;margin:1px 0}\n #atlas-quiz .aq-tip,#atlas-quiz .aq-score,#atlas-quiz .aq-count{font-size:14px}\n #atlas-quiz .aq-count b{font-size:16px}\n #atlas-quiz .aq-answer{min-height:46px;font-size:16px}\n #atlas-quiz .aq-pick{margin:10px 0}\n #atlas-quiz .aq-desc,#atlas-quiz .aq-sub{margin:8px 0;font-size:14px}\n #atlas-quiz .aq-join{margin-top:12px;padding-top:10px}\n}\n@container (max-height:480px){\n #atlas-quiz .aq-edge .aq-leaf{padding-block:12px}\n #atlas-quiz .aq-leaf .aq-brand{display:none}\n #atlas-quiz .aq-history{margin:7px 0}\n #atlas-quiz .aq-item{padding:4px 0;font-size:15px}\n #atlas-quiz .aq-total{margin-top:5px}\n #atlas-quiz .aq-total b,#atlas-quiz .aq-leaf h2,#atlas-quiz:not([data-page=menu]) .aq-leaf h2{font-size:30px}\n #atlas-quiz .aq-score .aq-clock{font-size:21px}\n #atlas-quiz .aq-story{top:12px;right:78px;left:auto}\n #atlas-quiz .aq-story .aq-year{padding:5px 9px;font-size:15px;min-height:36px}\n #atlas-quiz .aq-dot svg{width:42px;height:42px;left:-21px;top:-21px}\n #atlas-quiz .aq-dot.pin svg{top:-38px}\n}\n@media(prefers-reduced-motion:reduce){#atlas-quiz *{animation:none!important;transition:none!important}}\n#atlas-quiz .aq-item:after{content:'';width:6px;height:6px;border:solid var(--gold);border-width:1px 1px 0 0;transform:rotate(45deg);opacity:.75;flex:none;margin-right:3px}\n#atlas-quiz .aq-heads{padding-right:27px}\n#atlas-quiz .aq-item span{max-width:41%;overflow-wrap:anywhere}\n#atlas-quiz .aq-item small{line-height:1.35}\n#atlas-quiz .aq-dot.pin.foe svg{color:#90cbef}\n#atlas-quiz .aq-dot.pin.mine svg{color:#f6d797}\n#atlas-quiz .aq-row:has(.blue) strong{color:#aad2ed}\n#atlas-quiz .aq-invite canvas{image-rendering:pixelated}\n@container (max-width:679px){\n #atlas-quiz .aq-heads{padding-right:20px}\n #atlas-quiz .aq-dot b:not(:empty){width:max-content;max-width:32cqw;overflow-wrap:anywhere}\n #atlas-quiz[data-page=result] .aq-info h2{max-width:98%;font-size:24px;line-height:1.15}\n #atlas-quiz[data-page=result] .aq-story{top:auto;bottom:calc(100% - var(--story,152px))}\n #atlas-quiz[data-page=result] .aq-info{padding-right:5px}\n #atlas-quiz .aq-join input::placeholder{font-size:14px}\n #atlas-quiz .aq-history .aq-item{gap:7px}\n}\n@container (max-width:360px){\n #atlas-quiz .aq-edge .aq-leaf{padding-inline:18px}\n #atlas-quiz .aq-count{gap:8px;font-size:13px}\n #atlas-quiz .aq-story .aq-year{padding-inline:8px}\n #atlas-quiz .aq-row,#atlas-quiz .aq-row:has(b){font-size:14px;gap:7px}\n #atlas-quiz .aq-info h2{font-size:23px}\n}\n\n\n#atlas-quiz .aq-pick .aq-mode:first-child{grid-column:1/-1}\n#atlas-quiz .aq-dot.truth svg{scale:.89}\n#atlas-quiz .aq-flag{outline:1px solid #f3d59b77;outline-offset:2px;filter:saturate(.83)}\n#atlas-quiz .aq-flag:not([hidden]){margin-inline:3px 16px}\n#atlas-quiz .aq-versus,#atlas-quiz .aq-row .white,#atlas-quiz .aq-item b:not(.blue){color:#f2d699}\n#atlas-quiz .aq-layer path.route:not(.foe){stroke:#f6d797}\n#atlas-quiz .aq-row .aq-parts{color:#e1d9c7;font-size:.82em;white-space:nowrap}\n#atlas-quiz .aq-row strong{white-space:nowrap}\n#atlas-quiz .aq-actions button small{display:block;font-size:.8em;opacity:.85}\n#atlas-quiz .aq-ruler{position:absolute;bottom:calc(100% - 42px);left:4%;width:92%;display:flex;align-items:center;gap:10px;font-size:15px;color:#f3dfb0;pointer-events:none;text-shadow:0 1px 3px #091323}\n#atlas-quiz .aq-axis{position:relative;flex:1;height:1px;background:#d8caa7b8}\n#atlas-quiz .aq-axis:before{content:'';position:absolute;inset:-6px 0 0;background:repeating-linear-gradient(90deg,#dfd4b876 0 1px,transparent 1px calc(100% / var(--steps)))}\n#atlas-quiz .aq-axis>i{position:absolute;translate:-50% 0;top:-18px;width:3px;height:16px;background:#f6d797;box-shadow:0 0 2px #0b1526}\n#atlas-quiz .aq-axis>i.their{top:2px;background:#90d4ff}\n#atlas-quiz .aq-axis>i.true{width:10px;height:10px;top:-5px;rotate:45deg;background:#fff9ea;outline:2px solid #111c2c}\n#atlas-quiz .aq-bar:has(.aq-ruler){padding-top:66px}\n#atlas-quiz[data-kind=turn] .aq-count{gap:14px}\n#atlas-quiz[data-kind=turn] .aq-row{gap:13px}\n#atlas-quiz[data-kind=turn] .aq-info h2{max-width:68cqw}\n@container (max-width:1060px) and (min-width:680px){\n #atlas-quiz[data-kind=turn] .aq-bar:has(.aq-ruler){padding-inline:20px;gap:10px}\n #atlas-quiz[data-kind=turn] .aq-row{font-size:16px;gap:10px}\n #atlas-quiz[data-kind=turn] .aq-actions button{padding-inline:6px;min-width:80px}\n}\n@container (max-width:679px){\n #atlas-quiz .aq-flag:not([hidden]){margin-right:13px}\n #atlas-quiz[data-kind=turn] .aq-info h2{max-width:95%}\n #atlas-quiz .aq-count,#atlas-quiz[data-kind=turn] .aq-count{gap:9px}\n #atlas-quiz .aq-score:not(:has(.aq-clock,small)){position:absolute;right:65px;top:14px;width:auto;margin:0}\n #atlas-quiz[data-kind=turn] .aq-score:not(:has(.aq-clock,small)){position:static;margin-top:3px}\n #atlas-quiz .aq-ruler{font-size:13px;gap:6px}\n #atlas-quiz .aq-row{flex-wrap:wrap}\n #atlas-quiz[data-kind=turn] .aq-row{gap:5px 9px;font-size:15px}\n #atlas-quiz .aq-info h2{line-height:1.35}\n #atlas-quiz[data-kind=country][data-page=ask] .aq-info h2{font-size:clamp(21px,6.2cqw,28px);max-width:100%}\n #atlas-quiz .aq-pick{gap:6px}\n #atlas-quiz .aq-mode{padding:8px 5px}\n #atlas-quiz .aq-tab{padding:6px 0}\n}\n@container (max-height:480px) and (min-width:680px){\n #atlas-quiz .aq-tab{min-height:48px;padding:3px 0}\n #atlas-quiz .aq-tab small{margin:0}\n #atlas-quiz .aq-leaf .aq-list{margin-top:5px}\n #atlas-quiz .aq-tab svg{width:27px}\n #atlas-quiz .aq-edge .aq-leaf{width:37cqw}\n #atlas-quiz .aq-pick{grid-template-columns:repeat(3,1fr);gap:5px}\n #atlas-quiz .aq-pick .aq-mode:first-child{grid-column:1/3}\n #atlas-quiz .aq-mode{padding:7px 3px;font-size:15px}\n #atlas-quiz .aq-bar:has(.aq-ruler){padding-top:47px}\n #atlas-quiz .aq-ruler{bottom:calc(100% - 30px)}\n #atlas-quiz[data-page=menu] .aq-tab{min-height:44px}\n #atlas-quiz[data-page=menu] .aq-tab strong{font-size:18px}\n #atlas-quiz[data-page=menu] .aq-tab small{font-size:13px}\n body.atlas-globe #stage>canvas:is(#mp,#ws,#ln,#dy,#fg){translate:22cqw 0}\n}\n\r\n\n#atlas-quiz .aq-mast{position:absolute;left:-1px;bottom:19px;height:60px;width:2px;background:#edd091;box-shadow:0 0 0 1px #151f31,0 1px 4px #0b1221}\n#atlas-quiz .aq-mast:before{content:'';width:6px;height:6px;position:absolute;top:-3px;left:-2px;border-radius:50%;background:#f4d694;border:1px solid #122136}\n#atlas-quiz .aq-mast img{position:absolute;left:2px;top:5px;max-width:51px;height:31px;object-fit:contain;outline:1px solid #edd19b9c;background:#131d2b;box-shadow:1px 1px 4px #09102099;opacity:0;transform:translateY(7px);transition:opacity .28s,transform .42s;filter:saturate(.85)}\n#atlas-quiz .aq-mast:not(.new) img:first-child.loaded,#atlas-quiz .aq-mast.new img:nth-child(2).loaded{opacity:1;transform:none}\n@container (max-width:679px){\n #atlas-quiz .aq-mast{bottom:13px;height:43px}\n #atlas-quiz .aq-mast img{max-width:40px;height:23px}\n}\n\r\n\n/* 题面完全盖住世界地图，轮廓统一朝北，所有题目使用同一色调。 */\n#atlas-quiz[data-kind=country][data-page=ask]{background:#080f1d}\n#atlas-quiz .aq-sky{position:absolute;inset:0;overflow:hidden;pointer-events:none;background:\n  radial-gradient(ellipse at 50% var(--mid),#183140 0%,#0e1e2e 38%,#081221 65%,#070e1b 100%)}\n#atlas-quiz .aq-sky:before{content:'';inset:0;position:absolute;opacity:.48;background:\n  radial-gradient(1.2px 1.2px at 38px 142px,#f1d697,transparent) 0 0 /223px 271px,\n  radial-gradient(1px 1px at 8px 19px,#f4e3bb,transparent) 0 0 /197px 173px,\n  radial-gradient(1.3px 1.3px at 96px 51px,#b5d5d8,transparent) 0 0 /321px 254px,\n  radial-gradient(1px 1px at 86px 122px,#e2c286,transparent) 0 0 /136px 222px}\n#atlas-quiz .aq-disc,#atlas-quiz .aq-outline{position:absolute;top:var(--mid);left:50%;translate:-50% -50%;width:var(--diameter);height:var(--diameter)}\n#atlas-quiz .aq-disc>svg,#atlas-quiz .aq-outline>svg,#atlas-quiz .aq-seal>svg{display:block;width:100%;height:100%;overflow:visible}\n#atlas-quiz .aq-outline{width:var(--limit);height:var(--limit);filter:drop-shadow(0 6px 9px #02091382);animation:aq-print .42s ease-out}\n@keyframes aq-print{from{opacity:.18;scale:.96}to{opacity:1;scale:1}}\n#atlas-quiz[data-kind=country][data-page=ask] .aq-top{background:none}\n#atlas-quiz[data-kind=country][data-page=ask] .aq-bar{background:linear-gradient(transparent,#091426ed 55%,#091323)}\n#atlas-quiz[data-kind=country] .aq-dot{display:none}\n#atlas-quiz[data-kind=country] .aq-layer>svg .aq-shadow{fill:none;stroke:#0a1626;stroke-width:4.6;stroke-linejoin:round;opacity:.8}\n#atlas-quiz[data-kind=country] .aq-layer>svg .aq-goldline{fill:#f9c46a1f;stroke:#ffe197;stroke-width:2.2;stroke-linejoin:round;animation:aq-find 1.1s ease-out}\n@keyframes aq-find{0%{fill:#f7dc93ac;stroke-width:4.5}100%{fill:#f9c46a1f;stroke-width:2.2}}\n#atlas-quiz .aq-seal{width:32px;height:29px;flex:none}\n#atlas-quiz .aq-history .aq-item:has(.aq-seal){gap:11px}\n#atlas-quiz .aq-history .aq-item:has(.aq-seal) small{white-space:nowrap}\n#atlas-quiz .aq-choices.countries[data-count=\"3\"]{grid-template-columns:repeat(3,minmax(0,1fr));max-width:1050px}\n#atlas-quiz .aq-choices.countries[data-count=\"6\"]{grid-template-columns:repeat(6,minmax(0,1fr));max-width:1590px;gap:10px}\n#atlas-quiz .aq-choices.countries[data-count=\"6\"] button{padding:7px 11px;gap:6px;font-size:clamp(17px,1.58cqw,24px)}\n#atlas-quiz[data-page=ask] .aq-count .aq-tier{color:#edcf91}\n#atlas-quiz .aq-levels{margin-top:25px}\n#atlas-quiz .aq-levels .aq-tab{min-height:clamp(90px,12.5cqh,130px)}\n#atlas-quiz .aq-stars{display:flex;justify-content:center;align-items:center;gap:6px;width:52px;flex:none}\n#atlas-quiz .aq-stars i{display:block;width:9px;height:9px;border:1px solid #dabc8188;rotate:45deg}\n#atlas-quiz .aq-stars .lit{background:#e7c888;border-color:#ffeece}\n#atlas-quiz .aq-levels .aq-tab strong{color:var(--iv)}\n#atlas-quiz .aq-levels .aq-tab:hover strong{color:#ffe0a3}\n#atlas-quiz .aq-levels .aq-tab small{line-height:1.4}\n#atlas-quiz .aq-levels .aq-prior{color:var(--gold);font-size:14px;font-family:var(--read);letter-spacing:0;margin-left:16px;font-weight:500}\n#atlas-quiz .aq-daily{display:flex;width:100%;align-items:center;justify-content:center;gap:14px}\n#atlas-quiz .aq-daily svg{width:25px;height:25px}\n#atlas-quiz .aq-tier-tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0}\n#atlas-quiz .aq-tier-tabs button{font-size:17px;padding:8px 0}\n#atlas-quiz .aq-grades .aq-sub{font-size:15px;margin:9px 0 17px;color:var(--quiet)}\n#atlas-quiz[data-page=duel] .aq-pick{margin-top:18px}\n#atlas-quiz[data-page=duel] .aq-join{margin-top:18px;padding-top:15px}\n@container(max-width:1120px){\n #atlas-quiz .aq-choices.countries[data-count=\"6\"]{grid-template-columns:repeat(3,minmax(0,1fr))}\n #atlas-quiz .aq-choices.countries[data-count=\"6\"] button{min-height:48px}\n}\n@container(max-width:679px){\n #atlas-quiz .aq-levels{margin-top:16px}\n #atlas-quiz .aq-stars{width:40px;gap:5px}\n #atlas-quiz .aq-stars i{width:8px;height:8px}\n #atlas-quiz .aq-levels .aq-tab{min-height:84px}\n #atlas-quiz .aq-grades .aq-sub{font-size:14px}\n #atlas-quiz .aq-history .aq-item:has(.aq-seal){gap:6px}\n #atlas-quiz .aq-seal{width:22px;height:21px}\n #atlas-quiz .aq-count .aq-tier{font-size:13px}\n #atlas-quiz .aq-choices.countries[data-count=\"6\"]{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n #atlas-quiz .aq-choices.countries[data-count=\"6\"] button{font-size:17px}\n #atlas-quiz .aq-choices.countries[data-count=\"3\"] button{padding:6px;gap:2px;font-size:16px}\n #atlas-quiz .aq-choices.countries[data-count=\"3\"] button i{display:none}\n #atlas-quiz[data-kind=country] .aq-link{margin-left:10px}\n #atlas-quiz[data-kind=country] .aq-tip{max-width:100%;font-size:14px}\n #atlas-quiz[data-kind=city] .aq-score:not(:has(.aq-clock,small)){position:static;margin-top:3px}\n #atlas-quiz .aq-bar:has(.aq-track) .aq-answer{min-width:0}\n #atlas-quiz .aq-top .aq-count:has(.aq-tier){gap:9px}\n}\n@container (max-width:370px){\n #atlas-quiz .aq-item:has(.aq-seal){font-size:14px}\n #atlas-quiz .aq-item:has(.aq-seal) i:first-child{display:none}\n}\n@container(max-height:550px) and (min-width:680px){\n #atlas-quiz .aq-levels .aq-tab{min-height:58px;padding:5px 0}\n #atlas-quiz .aq-levels{margin-top:10px}\n #atlas-quiz .aq-tab .aq-stars{width:38px}\n #atlas-quiz .aq-choices.countries[data-count=\"6\"] button{min-height:38px;font-size:15px;padding-block:4px}\n #atlas-quiz[data-kind=country] .aq-bar{padding-top:16px}\n #atlas-quiz .aq-grades .aq-sub{margin:5px 0 8px;font-size:13px}\n #atlas-quiz[data-page=duel] .aq-pick{margin:8px 0}\n #atlas-quiz[data-page=duel] .aq-join{margin-top:8px;padding-top:8px}\n #atlas-quiz .aq-tier-tabs button{font-size:15px;padding:5px 0}\n #atlas-quiz .aq-seal{height:18px;width:20px}\n}\n\n#atlas-quiz .aq-answer.aq-excluded{border-color:#e2c48238;opacity:.46}\n#atlas-quiz .aq-answer.aq-excluded span{text-decoration:line-through;text-decoration-thickness:1px}\n\n/* 小国和地区选区，留出地球，不用另一个浮层。 */\n#atlas-quiz .aq-format{display:grid;grid-template-columns:1fr 1fr;gap:0;margin:24px 0 14px;max-width:445px}\n#atlas-quiz .aq-format button{padding:9px 4px}\n#atlas-quiz .aq-scope{display:flex;align-items:center;gap:16px;color:var(--quiet);padding:7px 5px;min-height:42px;width:100%;max-width:445px;text-align:left}\n#atlas-quiz .aq-scope b{color:var(--gold);font:600 19px/1.4 var(--read);margin-left:auto}\n#atlas-quiz .aq-scope:after{display:block;content:'';width:8px;height:8px;border:solid var(--gold);border-width:1px 1px 0 0;rotate:45deg}\n#atlas-quiz .aq-scope:hover,#atlas-quiz .aq-area:hover{background-color:rgba(226,196,130,.09)}\n#atlas-quiz .aq-area-list{margin-top:24px;width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:14px}\n#atlas-quiz .aq-area{border-top:1px solid #e2c4823b;display:flex;align-items:center;justify-content:flex-start;gap:11px;padding:9px 6px;min-height:clamp(62px,9cqh,92px);text-align:left;font-size:18px}\n#atlas-quiz .aq-area[aria-pressed=true]{background-color:#e2c48212;color:var(--gold);border-top-color:var(--gold)}\n#atlas-quiz .aq-area .aq-seal,#atlas-quiz .aq-area>svg{width:32px;height:32px;flex:none}\n#atlas-quiz .aq-area small{color:var(--gold);margin-left:auto;font:500 15px var(--read)}\n#atlas-quiz .aq-area span{text-wrap:balance}\n#atlas-quiz .aq-area:first-child small{font-weight:700}\n#atlas-quiz[data-page=areas] .aq-edge{background:linear-gradient(90deg,#070d19 0%,#070d19e6 27%,#070d19b5 38%,transparent 64%)}\n@container(max-width:679px){\n #atlas-quiz[data-page=areas] .aq-edge{background:linear-gradient(0deg,#070d19 0%,#070d19eb 46%,#070d1900 79%)}\n}\n#atlas-quiz .aq-reference{fill:none;stroke:#bce9f3;stroke-width:2px;stroke-dasharray:6 5;vector-effect:non-scaling-stroke;stroke-linejoin:round;filter:drop-shadow(0 1px 2px #060e20)}\n#atlas-quiz .aq-key{display:inline-block;width:24px;border-top:2px solid var(--gold);vertical-align:middle;margin:0 .5em 3px 0}\n#atlas-quiz .aq-key.dotted{margin-left:1.3em;border-top:2px dashed #bce9f3}\n#atlas-quiz .aq-tip:has(.aq-key){display:flex;align-items:center}\n#atlas-quiz .aq-dated{font-variant-numeric:tabular-nums}\n#atlas-quiz .aq-grades .aq-scope{margin-bottom:10px;font-size:16px;max-width:100%}\n#atlas-quiz .aq-pick .aq-mode:first-child{grid-column:auto}\n#atlas-quiz .aq-pick{margin:14px 0}\n#atlas-quiz[data-kind=country] .aq-story{overflow-x:auto;scrollbar-width:thin}\n#atlas-quiz[data-kind=country] .aq-story button{min-width:0}\n#atlas-quiz .aq-levels:has(.aq-prior){margin-top:10px}\n@container(max-width:960px){\n #atlas-quiz .aq-area{padding:8px 4px;font-size:16px;gap:7px}\n #atlas-quiz .aq-area .aq-seal,#atlas-quiz .aq-area>svg{width:24px;height:25px}\n #atlas-quiz .aq-area-list{column-gap:10px}\n #atlas-quiz .aq-area small{font-size:13px}\n}\n@container(max-width:679px){\n #atlas-quiz .aq-format{margin:14px 0 9px}\n #atlas-quiz .aq-format button{font-size:16px;padding:8px 2px}\n #atlas-quiz .aq-scope{font-size:15px}\n #atlas-quiz .aq-scope b{font-size:17px}\n #atlas-quiz .aq-grades .aq-scope{margin-bottom:5px;min-height:32px}\n #atlas-quiz .aq-levels .aq-tab{min-height:76px}\n #atlas-quiz[data-kind=country] .aq-story:has(:nth-child(6)){width:calc(100% - 30px);max-width:380px}\n #atlas-quiz[data-kind=country] .aq-story .aq-year{padding-inline:1px;flex:1}\n #atlas-quiz[data-kind=country] .aq-info h2{font-size:clamp(19px,5.9cqw,25px)}\n #atlas-quiz .aq-area{min-height:64px;line-height:1.3}\n #atlas-quiz .aq-choices.countries[data-count=\"3\"] button{overflow-wrap:anywhere}\n}\n@container(max-height:660px){\n #atlas-quiz .aq-area-list,#atlas-quiz .aq-format{margin-top:10px}\n #atlas-quiz .aq-area{min-height:49px;padding-block:5px}\n #atlas-quiz .aq-levels .aq-tab{min-height:56px;padding-block:6px}\n #atlas-quiz .aq-levels{margin-top:10px}\n #atlas-quiz .aq-format button{padding-block:5px}\n}\n\n\n/* 大国断代始终使用同一幅题图，选完国名才添上参照线。 */\n#atlas-quiz:not(.aq-dating) .aq-reference{opacity:0}\n#atlas-quiz.aq-dating .aq-reference{transition:opacity .35s ease-out}\n#atlas-quiz .aq-steps{display:inline-flex;align-items:baseline;gap:.8em;color:var(--quiet)}\n#atlas-quiz .aq-steps .current{color:var(--gold)}\n#atlas-quiz .aq-steps small{margin-left:.36em;font-size:.86em}\n#atlas-quiz .aq-arrow{position:relative;display:inline-block;align-self:center;width:1.52em;border-top:1px solid #e0c289aa}\n#atlas-quiz .aq-arrow:after{content:'';width:5px;height:5px;position:absolute;right:0;top:-3px;border:solid var(--gold);border-width:1px 1px 0 0;rotate:45deg}\n#atlas-quiz .aq-tip:has(.aq-steps){display:flex;flex-wrap:wrap;align-items:baseline;row-gap:4px}\n#atlas-quiz .aq-tip:has(.aq-steps) .aq-link{font-size:.9em;line-height:1.6;padding:1px 0 4px}\n#atlas-quiz .aq-tip:has(.aq-steps) .aq-help{margin-left:0;flex-basis:100%;text-align:left;width:fit-content}\n#atlas-quiz .aq-compare{flex-basis:100%;white-space:nowrap;font-size:.94em}\n#atlas-quiz .aq-both>span{display:inline-flex;align-items:baseline;gap:.35em}\n#atlas-quiz .aq-both .aq-parts{color:#f6d28d;font-variant-numeric:tabular-nums}\n#atlas-quiz .aq-both .aq-parts.miss{color:#d2bbaf}\n#atlas-quiz .aq-both:has(.blue) .aq-parts:not(.miss){color:#b8dcfa}\n@container(min-width:680px) and (max-width:1020px){\n #atlas-quiz[data-kind=country] .aq-story{max-width:44cqw;right:77px}\n #atlas-quiz[data-kind=country] .aq-story .aq-year{font-size:clamp(15px,1.8cqw,18px);padding-inline:1cqw}\n #atlas-quiz[data-kind=country][data-page=result]:has(.aq-story) .aq-info h2{font-size:clamp(19px,2.74cqw,28px)}\n #atlas-quiz[data-kind=country][data-page=result]:has(.aq-story) .aq-info{max-width:calc(56cqw - 110px)}\n #atlas-quiz[data-kind=country][data-page=result]:has(.aq-story) .aq-flag{max-width:39px;max-height:28px;margin-right:12px}\n #atlas-quiz[data-kind=country][data-page=result]:has(.aq-story) .aq-actions button{min-width:80px;padding-inline:9px}\n #atlas-quiz[data-kind=country][data-page=result]:has(.aq-story) .aq-bar{padding-inline:20px;gap:12px}\n #atlas-quiz[data-kind=country][data-page=ask] .aq-info:has(.aq-steps) h2{font-size:clamp(23px,3.5cqw,31px)}\n #atlas-quiz .aq-tip:has(.aq-steps){font-size:15px}\n}\n@container(max-width:960px){\n #atlas-quiz .aq-both,#atlas-quiz .aq-both:has(b){gap:10px;font-size:16px}\n #atlas-quiz .aq-info:has(.aq-steps){max-width:48cqw}\n}\n@container(max-width:679px){\n #atlas-quiz .aq-info:has(.aq-steps){max-width:100%}\n #atlas-quiz .aq-steps{gap:.5em}\n #atlas-quiz .aq-tip:has(.aq-steps){min-height:53px;align-content:start}\n #atlas-quiz[data-kind=country][data-page=result]:has(.aq-story) .aq-info h2{font-size:clamp(17px,5.65cqw,24px);max-width:calc(100% - 38px)}\n #atlas-quiz[data-kind=country][data-page=result] .aq-flag:not([hidden]){max-width:36px;max-height:25px;margin-right:11px}\n #atlas-quiz .aq-tip:has(.aq-steps) .aq-help{flex-basis:auto;margin-right:35%;white-space:nowrap}\n #atlas-quiz .aq-info:has(.aq-steps) .aq-tip .aq-link{font-size:14px}\n #atlas-quiz .aq-arrow{width:1.2em}\n #atlas-quiz .aq-both,#atlas-quiz .aq-both:has(b){gap:5px 9px;font-size:clamp(13px,3.7cqw,16px)}\n #atlas-quiz .aq-both>span{gap:.23em}\n}\n@container(max-width:360px){\n #atlas-quiz.aq-dating .aq-steps small{display:none}\n #atlas-quiz .aq-choices.countries[data-count=\"3\"][role=group] button{padding-inline:3px;font-size:clamp(14px,4.5cqw,16px)}\n #atlas-quiz .aq-both:has(b){column-gap:6px}\n}\n@media(prefers-reduced-motion:reduce){\n #atlas-quiz.aq-dating .aq-reference{transition:none}\n}\n\n\n/* 游戏内让开题干和计时，退出后画质建议仍按原图显示。 */\nbody.caing:has(#atlas-quiz) #q-notice{display:none}\n#atlas-quiz[data-page=menu] .aq-list{margin-top:clamp(9px,2.8cqh,36px)}\n#atlas-quiz[data-page=menu] .aq-tab{min-height:clamp(61px,9.25cqh,100px);padding-block:6px}\n#atlas-quiz .aq-tools{border-top:1px solid var(--line);display:flex;align-items:center;max-width:445px;gap:clamp(12px,2cqw,30px);margin-top:6px;padding-top:7px;flex-wrap:wrap;row-gap:0}\n#atlas-quiz .aq-shortcut,#atlas-quiz .aq-forget,#atlas-quiz .aq-repeat{color:var(--gold);font-size:16px;line-height:1.5;min-height:40px}\n#atlas-quiz .aq-shortcut b{font-size:.9em;margin-left:.48em;color:var(--quiet)}\n#atlas-quiz .aq-shortcut:hover,#atlas-quiz .aq-forget:hover,#atlas-quiz .aq-repeat:hover{color:#ffe5a4;text-decoration:underline;text-underline-offset:6px}\n#atlas-quiz .aq-repeat{display:block;margin:9px auto 0}\n#atlas-quiz .aq-format{grid-template-columns:repeat(3,minmax(0,1fr))}\n#atlas-quiz .aq-format button+button{border-left-color:transparent}\n#atlas-quiz .aq-format button[aria-pressed=true]{border-color:var(--gold)}\n#atlas-quiz .aq-pick .aq-mode:first-child{grid-column:1/-1}\n#atlas-quiz .aq-today{width:100%;display:flex;align-items:center;gap:13px;padding:11px 4px;margin-top:20px;border-block:1px solid var(--line);color:var(--gold);font-size:21px}\n#atlas-quiz .aq-today svg{width:27px;height:27px}\n#atlas-quiz .aq-today b{font-size:16px;margin-left:auto;color:var(--quiet)}\n#atlas-quiz .aq-filters{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0 16px}\n#atlas-quiz .aq-filters .aq-mode{font-size:15px;padding:6px 11px}\n#atlas-quiz .aq-book-list{margin-top:18px;max-height:44cqh;overflow:auto;scrollbar-width:thin;scrollbar-color:#caad74 #0b1628;overscroll-behavior:contain}\n#atlas-quiz .aq-book-row{display:flex;align-items:center;border-top:1px solid #e2c48240;gap:12px}\n#atlas-quiz .aq-book-row .aq-item{border:0;flex:1;min-width:0;padding:10px 3px}\n#atlas-quiz .aq-book-row .aq-item>svg,#atlas-quiz .aq-book-row .aq-seal{width:31px;height:31px;flex:none}\n#atlas-quiz .aq-book-row .aq-item span{max-width:none;flex:1;font-size:18px}\n#atlas-quiz .aq-book-row .aq-item small{display:block;color:var(--quiet);font-size:14px}\n#atlas-quiz .aq-forget{font-size:14px;color:var(--quiet);padding:4px 9px}\n#atlas-quiz .aq-counter{display:flex;align-items:center;gap:11px}\n#atlas-quiz .aq-counter output{min-width:2.4em;text-align:center;line-height:1.2}\n#atlas-quiz .aq-adjust{width:42px;height:42px;font-size:26px;line-height:1;border:1px solid var(--line);color:var(--gold)}\n#atlas-quiz .aq-adjust:active{background:#dfbe7833}\n#atlas-quiz .aq-guessed-date:after{content:'';position:absolute;bottom:2px;left:25%;width:50%;border-bottom:2px dashed #addafb}\n#atlas-quiz .aq-guessed-date{position:relative}\n#atlas-quiz .aq-year{white-space:nowrap}\n#atlas-quiz .aq-seq-result{white-space:nowrap}\n#atlas-quiz .aq-seq-result small{font-size:.8em;color:var(--quiet)}\n#atlas-quiz .aq-sky.aq-sequence{pointer-events:auto}\n#atlas-quiz .aq-charts{display:grid;position:absolute;top:var(--chart-top);height:var(--chart-height);left:4%;width:92%;gap:clamp(12px,1.4cqw,28px);grid-template-columns:repeat(var(--cols),minmax(0,1fr));grid-template-rows:repeat(var(--rows),minmax(0,1fr))}\n#atlas-quiz .aq-inks{position:absolute;width:0;height:0}\n#atlas-quiz .aq-chart{position:relative;display:grid;place-items:center;min-height:0;min-width:0;width:100%;height:100%;isolation:isolate;outline:none;transition:background-color .18s}\n#atlas-quiz .aq-chart:before{content:\"\";position:absolute;inset:0;border:1px solid #d7bf8244;background:radial-gradient(ellipse at 50% 54%,#38616524,transparent 78%);z-index:-1}\n#atlas-quiz .aq-chart[aria-pressed=true]:before{border-color:#ebce8d;background-color:#bba06812}\n#atlas-quiz .aq-print{display:block;position:absolute;inset:8% 5%;filter:drop-shadow(0 6px 8px #060c15a6);animation:aq-print .35s ease-out}\n#atlas-quiz .aq-print svg{display:block;width:100%;height:100%;overflow:visible}\n#atlas-quiz .aq-id,#atlas-quiz .aq-rank{position:absolute;top:clamp(9px,1.5cqh,20px);left:clamp(9px,1.4cqw,28px);color:#f4d99e;font:600 clamp(22px,2.1cqw,35px)/1.2 Georgia,serif}\n#atlas-quiz .aq-rank{left:auto;right:clamp(8px,1.2cqw,18px);display:grid;place-items:center;font-size:19px;background:#f1d191;color:#0c1926;width:31px;height:31px;border-radius:50%}\n#atlas-quiz .aq-rank:empty{display:none}\n#atlas-quiz .aq-charts:not(.big) .aq-chart:only-child{grid-column:1/-1}\n#atlas-quiz .stagger .aq-charts:not(.big) .aq-chart:last-child{grid-column:1/-1;justify-self:center;width:calc(50% - 6px)}\n#atlas-quiz .aq-arranged{display:flex;align-items:center;gap:12px;margin-right:clamp(8px,2cqw,28px);min-height:42px}\n#atlas-quiz .aq-arranged b{display:block;font:500 26px/1.2 Georgia,serif;color:var(--gold);width:1em;text-align:center}\n#atlas-quiz .aq-arranged b.slot{border-bottom:1px solid var(--line)}\n#atlas-quiz .aq-arranged:has(.aq-slot-year){padding-bottom:19px}\n#atlas-quiz .aq-arranged:has(.aq-slot-year) b{position:relative;width:2em}\n#atlas-quiz .aq-slot-year{position:absolute;top:100%;left:50%;translate:-50% 4px;font:500 15px/1 var(--read);color:var(--quiet)}\n#atlas-quiz .aq-tip:has(.aq-overlay-switch){display:flex;align-items:baseline;gap:0 16px;flex-wrap:wrap}\n#atlas-quiz .aq-tip .aq-overlay-switch{margin:0;padding:0 0 5px;white-space:nowrap}\n#atlas-quiz .aq-overlay-date{color:#b5e6ff;white-space:nowrap;font-size:.95em}\n#atlas-quiz .aq-overlay-date:before{display:inline-block;content:\"\";width:1.4em;border-top:2px dashed currentColor;margin:0 .35em 3px 0}\n#atlas-quiz .aq-arranged .aq-arrow{align-self:center}\n#atlas-quiz .aq-charts.big{grid-template-columns:minmax(0,1fr) minmax(104px,18%);grid-template-rows:repeat(3,minmax(0,1fr))}\n#atlas-quiz .aq-charts.big[data-count=\"2\"]{grid-template-rows:1fr}\n#atlas-quiz .aq-charts.big[data-count=\"3\"]{grid-template-rows:1fr 1fr}\n#atlas-quiz .aq-chart.featured{grid-area:1/1/-1/2}\n#atlas-quiz .aq-chart.mini{grid-column:2}\n#atlas-quiz .aq-chart.mini .aq-id{top:5px;left:8px;font-size:17px}\n#atlas-quiz .aq-chart.mini .aq-rank{width:19px;height:19px;top:5px;right:5px;font-size:14px}\n#atlas-quiz[data-page=result][data-kind=country] .aq-story:not(:has(:nth-child(5))) .aq-year{padding-inline:14px}\n#atlas-quiz[data-page=result] .aq-bar:has(.aq-seq-result) .aq-actions button{padding-inline:14px;min-width:88px}\n#atlas-quiz.aq-sorting .aq-bar{min-height:0}\n#atlas-quiz .aq-charts:not(.big){align-content:center;max-height:calc(var(--card-limit) * var(--rows) + 14px);top:var(--mid);transform:translateY(-50%)}\n#atlas-quiz .aq-chart:after{content:\"\";position:absolute;inset:0;pointer-events:none;background:linear-gradient(var(--gold),var(--gold)) left top/19px 1px,linear-gradient(var(--gold),var(--gold)) right bottom/19px 1px,linear-gradient(var(--gold),var(--gold)) left top/1px 19px,linear-gradient(var(--gold),var(--gold)) right bottom/1px 19px;background-repeat:no-repeat;opacity:.7}\n#atlas-quiz .aq-layer .aq-blue-line,#atlas-quiz .aq-layer .aq-blue-shadow{stroke:#b5e6ff;stroke-width:2.4;stroke-dasharray:7 4;fill:#8fd8ff30;stroke-linejoin:round}\n#atlas-quiz .aq-layer .aq-blue-shadow{stroke:#102638;stroke-width:4.2;fill:none}\n#atlas-quiz .aq-truth-label{color:#ffe2a3}\n#atlas-quiz .aq-picked-label{color:#b5e6ff;margin-left:1.2em}\n#atlas-quiz .aq-truth-label:before,#atlas-quiz .aq-picked-label:before{content:\"\";display:inline-block;width:1.5em;border-top:2px solid currentColor;margin-right:.45em;vertical-align:middle}\n#atlas-quiz .aq-picked-label:before{border-top-style:dashed}\n#atlas-quiz .aq-cross{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:74px;height:74px;color:#ffdf98;filter:drop-shadow(0 1px 1px #050d1e) drop-shadow(0 0 2px #050d1e)}\n#atlas-quiz .aq-cross svg{display:block;fill:none;stroke:currentColor;stroke-width:2}\n#atlas-quiz .aq-aim[aria-pressed=true]{background:#183548;color:#f5dc9f}\n#atlas-quiz .aq-clue-list{margin-top:7px;pointer-events:auto;background:#080f1df2;padding:6px 14px;border-left:2px solid var(--gold);max-width:min(420px,85cqw)}\n#atlas-quiz .aq-clue-list .aq-clue{display:block;text-align:left;min-height:36px;font-size:16px;padding:5px 0;line-height:1.5}\n#atlas-quiz .aq-clue-list button.aq-clue:before{display:inline-block;content:\"\";width:8px;height:8px;border-radius:50%;border:1px solid var(--gold);margin:0 10px 1px 0}\n#atlas-quiz .aq-clue[aria-pressed=true]:before{background-color:var(--gold)}\n#atlas-quiz .aq-clue[aria-pressed=true],#atlas-quiz button.aq-clue:hover{color:var(--gold)}\n#atlas-quiz .aq-tip:has(.aq-see-clues){display:flex;align-items:baseline;flex-wrap:wrap}\n#atlas-quiz .aq-tip>.aq-see-clues{margin-left:0}\n#atlas-quiz .aq-tip>.aq-see-clues:not(:only-child){margin-left:14px}\n#atlas-quiz[data-kind=year] .aq-actions button{min-width:0;padding-inline:14px}\n@media(hover:hover){\n #atlas-quiz .aq-chart:hover:before{border-color:#ebce8d}\n #atlas-quiz .aq-chart:hover,#atlas-quiz .aq-today:hover,#atlas-quiz .aq-adjust:hover{background-color:#e2c48212}\n}\n@container(max-width:1100px){\n #atlas-quiz .aq-seq-result,#atlas-quiz .aq-row.aq-seq-result:has(b){gap:10px;font-size:16px}\n #atlas-quiz[data-page=result][data-kind=country] .aq-story:not(:has(:nth-child(5))) .aq-year{padding-inline:7px}\n #atlas-quiz[data-page=result] .aq-bar:has(.aq-seq-result) .aq-actions button{min-width:0;padding-inline:9px}\n}\n@container(max-width:820px) and (min-width:680px){\n #atlas-quiz .aq-seq-result{flex-wrap:wrap}\n #atlas-quiz .aq-chart .aq-id{font-size:19px}\n #atlas-quiz .aq-chart .aq-rank{width:23px;height:23px;font-size:15px}\n}\n@container(max-width:679px){\n #atlas-quiz[data-kind] .aq-info h2,#atlas-quiz[data-kind=country][data-page=ask] .aq-info h2{max-width:calc(100% - 40px);text-wrap:balance}\n #atlas-quiz .aq-tip:has(.aq-overlay-switch){gap:0 9px;font-size:14px}\n #atlas-quiz .aq-tip:has(.aq-overlay-switch) .aq-overlay-switch{margin-left:0}\n #atlas-quiz .aq-overlay-date:before{width:1.1em}\n #atlas-quiz[data-kind=city] .aq-choices button{font-size:16px;padding-inline:6px;min-width:0;flex:1.25}\n #atlas-quiz[data-kind=city] .aq-choices .aq-reset{flex:.72}\n #atlas-quiz[data-kind=year] .aq-actions button{padding-inline:3px}\n #atlas-quiz[data-kind=year] .aq-actions button:first-child{flex:1.4}\n #atlas-quiz .aq-clue-list .aq-clue{font-size:14px}\n #atlas-quiz .aq-top:has(.aq-tier) .aq-score:not(:has(small,.aq-clock)){position:static;justify-content:flex-start}\n #atlas-quiz .aq-edge .aq-leaf{padding-top:54px}\n #atlas-quiz[data-page=menu] .aq-tab{min-height:clamp(51px,7.65cqh,72px);padding-block:5px}\n #atlas-quiz[data-page=menu] .aq-tab small{font-size:clamp(13px,3.6cqw,16px)}\n #atlas-quiz[data-page=menu] .aq-tab strong{font-size:20px}\n #atlas-quiz .aq-shortcut{font-size:clamp(13px,3.9cqw,16px)}\n #atlas-quiz .aq-tools{gap:0 14px;margin-top:3px;padding-top:3px}\n #atlas-quiz .aq-format button{font-size:clamp(14px,4cqw,17px)}\n #atlas-quiz .aq-counter{gap:5px;justify-content:space-between}\n #atlas-quiz .aq-adjust{width:clamp(32px,9cqw,42px);height:42px}\n #atlas-quiz .aq-choices:has(.aq-counter){grid-template-columns:minmax(149px,1.18fr) 1fr}\n #atlas-quiz .aq-choices:has(.aq-counter) .aq-ok{padding-inline:3px}\n #atlas-quiz .aq-charts{gap:10px}\n #atlas-quiz .aq-chart .aq-id{font-size:18px;top:7px;left:9px}\n #atlas-quiz .aq-chart .aq-rank{width:23px;height:23px;font-size:15px;top:6px;right:6px}\n #atlas-quiz .aq-chart .aq-print{inset:13% 4% 8%}\n #atlas-quiz .aq-charts.big{grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:minmax(0,1fr) 23%}\n #atlas-quiz .aq-charts.big[data-count=\"2\"]{grid-template-columns:1fr;grid-template-rows:minmax(0,1fr) 23%}\n #atlas-quiz .aq-charts.big[data-count=\"3\"]{grid-template-columns:1fr 1fr;grid-template-rows:minmax(0,1fr) 23%}\n #atlas-quiz .aq-chart.featured{grid-area:1/1/2/-1}\n #atlas-quiz .aq-chart.mini{grid-column:auto;grid-row:2}\n #atlas-quiz .aq-choices:has(.aq-arranged){display:grid;grid-template-columns:1fr 1.6fr;gap:8px 12px}\n #atlas-quiz .aq-arranged{margin:0;grid-column:1/3;min-height:30px;justify-content:center}\n #atlas-quiz .aq-arranged b{font-size:20px}\n #atlas-quiz .aq-arranged .aq-arrow{width:1em}\n #atlas-quiz.aq-sorting .aq-bar{min-height:0;padding-top:22px}\n #atlas-quiz.aq-sorting .aq-tip .aq-link{margin-left:9px;padding-bottom:3px}\n #atlas-quiz .aq-seq-result,#atlas-quiz .aq-row.aq-seq-result:has(b){font-size:clamp(13px,3.7cqw,17px);gap:6px}\n #atlas-quiz[data-page=result] .aq-bar:has(.aq-seq-result) .aq-actions button{padding-inline:3px}\n #atlas-quiz .aq-seq-result small{font-size:12px}\n #atlas-quiz .aq-row.aq-seq-result b{min-width:auto}\n #atlas-quiz .aq-item:has(.aq-seal) small{font-size:12px}\n #atlas-quiz .aq-score:has(small){position:static}\n #atlas-quiz .aq-history{margin:12px 0}\n #atlas-quiz .aq-today{font-size:18px;margin-top:14px}\n #atlas-quiz .aq-filters .aq-mode{font-size:14px;padding:5px 8px}\n #atlas-quiz[data-page=book] .aq-edge{background:linear-gradient(0deg,#080e1b 0%,#080e1bf5 70%,#080e1b77)}\n}\n@container(max-width:679px) and (max-height:740px){\n #atlas-quiz .aq-edge{background:linear-gradient(180deg,#080e1b33 0%,#080e1bb8 16%,#080e1bf3 37%,#080e1b 62%)}\n #atlas-quiz[data-page=menu] .aq-tab{padding-block:5px}\n #atlas-quiz[data-page=menu] .aq-leaf h2{font-size:35px}\n #atlas-quiz[data-page=menu] .aq-tab strong{font-size:18px}\n #atlas-quiz[data-page=menu] .aq-tab small{font-size:13px;margin-top:0}\n #atlas-quiz .aq-edge .aq-leaf{padding-top:53px}\n #atlas-quiz[data-page=menu] .aq-tab>svg{width:27px}\n #atlas-quiz .aq-shortcut{min-height:36px}\n}\n@container(max-height:650px){\n #atlas-quiz[data-page=menu] .aq-tab{min-height:49px;padding-block:4px}\n #atlas-quiz[data-page=menu] .aq-list{margin-top:8px}\n #atlas-quiz .aq-chart .aq-id{top:4px;left:6px;font-size:16px}\n #atlas-quiz .aq-chart .aq-rank{top:4px;right:5px;font-size:14px;width:21px;height:21px}\n #atlas-quiz.aq-sorting .aq-bar{min-height:0;padding-top:12px}\n #atlas-quiz.aq-sorting .aq-top .aq-info h2{font-size:21px}\n #atlas-quiz.aq-sorting .aq-tip{line-height:1.25}\n #atlas-quiz .aq-format{margin-block:5px}\n}\n@container(max-height:480px) and (min-width:680px){\n #atlas-quiz[data-page=menu] .aq-tab{min-height:39px;padding:3px 0}\n #atlas-quiz[data-page=menu] .aq-tab small{display:none}\n #atlas-quiz[data-page=menu] .aq-tab svg{width:24px}\n #atlas-quiz[data-page=menu] .aq-leaf{padding-block:11px}\n #atlas-quiz .aq-arranged{gap:6px}\n #atlas-quiz[data-page=duel] .aq-pick{grid-template-columns:repeat(4,1fr)}\n #atlas-quiz[data-page=duel] .aq-pick .aq-mode:first-child{grid-column:auto}\n}\n@media(prefers-reduced-motion:reduce){\n #atlas-quiz .aq-print,#atlas-quiz .aq-leaf,#atlas-quiz .aq-outline,#atlas-quiz .aq-bar,#atlas-quiz .aq-goldline{animation:none!important}\n}\r\n";document.head.append(sheet);
const st = el('style'); st.textContent = `
#cai{position:absolute;inset:0;z-index:40;color:#f7efdc;font-family:var(--read,inherit);--cb:138px}#cai.off{display:none}#cai button{font:inherit;color:inherit;background:none;border:0;border-radius:0;cursor:pointer}#cai :is(p,h2,h3,ul){margin:0;padding:0}
#cai .net{position:absolute;inset:0;touch-action:none;cursor:grab}#cai .net:active{cursor:grabbing}#cai .net.in{cursor:grab}#cai .net.in:active{cursor:grabbing}#cai .mu{position:absolute;inset:0;background:#0a1120;opacity:0;pointer-events:none;transition:opacity 420ms ease}#cai .mu.on{opacity:1;pointer-events:auto;transition-duration:180ms}
#cai .tou{position:absolute;left:0;top:0;padding:24px 90px 70px 30px;max-width:min(760px,100%);pointer-events:none;background:radial-gradient(ellipse 100% 100% at 0 20%,rgba(9,15,29,.94),rgba(9,15,29,.82) 45%,rgba(9,15,29,.4) 70%,rgba(9,15,29,0) 92%);-webkit-mask:linear-gradient(#000 calc(100% - 60px),transparent);mask:linear-gradient(#000 calc(100% - 60px),transparent)}@container (min-width:760px) and (min-height:481px){#cai .tou{min-width:600px}}#cai .no{font-size:16px;font-weight:600;color:#e2c482;white-space:pre-wrap}#cai h2{font:900 38px/1.35 var(--display);letter-spacing:.04em;color:#f7efdc}:root.hz #cai h2{letter-spacing:0;font-size:34px}#cai .tip{margin-top:4px!important;font-size:15.5px;line-height:1.7;color:#d9d3c0;text-wrap:pretty}#cai .tip b{display:block;color:#f3dda6;font-weight:700;font-size:17px}#cai .foe{font-size:15px;line-height:1.7;color:#d9d3c0}
#cai .x{position:absolute;right:16px;top:16px;width:44px;height:44px;display:grid;place-items:center;background:rgba(9,15,29,.82);box-shadow:0 0 0 1px rgba(226,196,130,.34);z-index:3}#cai .x svg{width:17px;height:17px;fill:none;stroke:#d9d3c0;stroke-width:1.5;stroke-linecap:round}#cai .x:hover svg{stroke:#f3dda6}
#cai .bar{position:absolute;left:0;right:0;bottom:0;height:var(--cb);display:flex;align-items:stretch;gap:34px;padding:0 30px;background:linear-gradient(rgba(11,21,38,0),rgba(11,21,38,.93) 20%,#0b1526 48%)}#cai .ru{position:relative;flex:1;min-width:0;touch-action:none;cursor:pointer;user-select:none;-webkit-user-select:none}#cai.done .ru{cursor:default}
#cai .ru svg{position:absolute;left:0;bottom:8px;width:100%;height:74px;overflow:visible}#cai .ru path{fill:none;stroke-width:1}#cai .ru .a{stroke:rgba(247,239,220,.36)}#cai .ru .b{stroke:rgba(247,239,220,.72)}#cai .ru text{font:500 13px var(--read,inherit);fill:#bdb7a4;text-anchor:middle}#cai .rg{fill:rgba(226,196,130,.3)}
#cai .m1 path{stroke:#f7efdc;stroke-width:1.500}#cai .m1 circle{fill:#f7efdc}#cai .m2 path,#cai .go{stroke:#e8b84c;stroke-width:2}#cai .m2 circle{fill:#e8b84c;stroke:#0b1526;stroke-width:1.500}#cai .knob{position:absolute;left:-22px;bottom:8px;width:44px;height:74px;outline:none}#cai .knob:focus-visible{outline:2px solid #e2c482;outline-offset:-2px}#cai.done .knob{display:none}
#cai .yr{position:absolute;left:0;top:10px;display:flex;align-items:center;gap:2px;height:50px;will-change:transform}#cai .yr b{font:900 42px/1 var(--display);font-variant-numeric:tabular-nums;letter-spacing:.01em;color:#f3dda6;min-width:98px;text-align:center;transition:color 160ms}#cai .yr.wei b{color:#9c9582}#cai .st{width:34px;height:44px;display:grid;place-items:center;padding:0}#cai .ru .st svg{position:static;width:16px;height:16px}#cai .ru .st path{stroke:#d9d3c0;stroke-width:1.600;stroke-linecap:round;stroke-linejoin:round}#cai .st:hover path{stroke:#f3dda6!important}#cai.done .yr{display:none}
#cai .en{position:absolute;top:22px;display:flex;align-items:baseline;gap:7px;white-space:nowrap;animation:cai-in 260ms ease-out}#cai .en i{font-style:normal;font-size:13.5px;color:#bdb7a4}#cai .en b{font:900 25px/1 var(--display);color:#f7efdc}#cai .en.real b{color:#f0c661}
#cai .ac{display:flex;flex-direction:column;justify-content:center;gap:9px;width:178px;padding-top:16px}#cai .ac[hidden]{display:flex!important;visibility:hidden}#cai :is(.ac,.ft) button{min-height:44px;padding:4px 12px;font-size:16px;font-weight:700;line-height:1.25;border:1px solid rgba(226,196,130,.5);background:rgba(11,21,38,.7);transition:background 140ms}#cai :is(.ac,.ft) button:hover{background:rgba(226,196,130,.14)}#cai :is(.ac,.ft) button.m{background:#e2c482;color:#0a1120;border-color:#e2c482}#cai :is(.ac,.ft) button.m:hover{background:#f3dda6}#cai .ac button:disabled{background:rgba(226,196,130,.16)!important;color:#a9a18c;border-color:transparent;cursor:default}#cai .ac .h{min-height:36px;font-size:15px}
#cai .big{position:absolute;left:50%;top:clamp(20px,9%,96px);transform:translateX(-50%);font:900 132px/1 var(--display);font-variant-numeric:tabular-nums;letter-spacing:.01em;color:#f7efdc;text-shadow:0 0 34px rgba(9,15,29,.95),0 0 12px rgba(9,15,29,.9),0 3px 2px rgba(9,15,29,.7);pointer-events:none;opacity:0;transition:opacity 260ms,color 500ms,visibility 260ms}#cai:not(.done) .big,#cai.open .big{visibility:hidden}#cai.done .big{opacity:1}#cai.land .big{color:#f0c661}#cai.open .big{opacity:0}#cai.done .tou .tip,#cai.done .foe,#cai.done h2{display:none}#cai.done .tou{background:none;-webkit-mask:none!important;mask:none!important}#cai.done .no{width:fit-content;margin:-4px -10px 0!important;padding:4px 10px;background:rgba(9,15,29,.82)}
#cai .res{position:absolute;right:16px;top:72px;max-height:calc(100% - var(--cb) - 74px);width:372px;display:flex;flex-direction:column;visibility:hidden;opacity:0;transform:translateY(10px);transition:opacity 300ms,transform 300ms,visibility 0s 300ms;background:linear-gradient(170deg,rgba(17,28,50,.97),rgba(9,15,29,.98));box-shadow:0 0 0 1px rgba(226,196,130,.42),0 14px 40px rgba(4,8,18,.5)}#cai.open .res{visibility:visible;opacity:1;transform:none;transition-delay:0s}
#cai .tp{display:flex;flex-wrap:wrap;row-gap:0!important;align-items:baseline;justify-content:space-between;gap:12px;padding:18px 24px 10px}#cai .ye{font:900 46px/1.1 var(--display);color:#f0c661;white-space:nowrap}#cai .fo{flex-basis:100%;font-size:14px;color:#bdb7a4}#cai .of{font:900 25px/1.2 var(--display);color:#f7efdc;text-align:right}#cai .bd{flex:1;min-height:0;overflow:auto;padding:0 24px 10px;scrollbar-width:thin;scrollbar-color:rgba(226,196,130,.4) transparent;-webkit-mask:linear-gradient(#000 calc(100% - 16px),transparent);mask:linear-gradient(#000 calc(100% - 16px),transparent)}#cai .bd section{padding:7px 0 2px}#cai h3{font:700 14.5px/1.6 var(--read,inherit);color:#e2c482}#cai .cl{font-size:16px;line-height:1.65;text-wrap:pretty}
#cai ul{list-style:none}#cai li button{display:block;width:calc(100% + 16px);margin:0 -8px;padding:3px 8px;text-align:left;line-height:1.45}#cai li button:hover{background:rgba(226,196,130,.12)}#cai li span{display:block;font-size:13px;color:#bdb7a4;white-space:pre-wrap}#cai li strong{font-size:16.5px;font-weight:700}
#cai .my p{display:flex;justify-content:space-between;gap:16px;font-size:15.5px;font-weight:600}#cai .my .nx{margin-top:6px;font-size:13.5px;font-weight:400;color:#bdb7a4}#cai .gr{display:grid;grid-template-columns:repeat(10,1fr);height:52px;margin:2px 0 4px;border-bottom:1px solid rgba(226,196,130,.4)}#cai .gr .c{display:flex;flex-direction:column;align-items:center;justify-content:flex-end}#cai .gr em{font-style:normal;font-size:12.5px;line-height:1.5;color:#d9d3c0}#cai .gr i{width:9px;background:rgba(247,239,220,.5)}#cai .gr .now i{background:#e8b84c}#cai .gr .now em{color:#f0c661;font-weight:700}#cai .gr .z em{color:#f0c661}
#cai .ft{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;padding:12px 24px 18px}#cai .ft button:first-child{grid-column:1/-1}#cai .ft button:not(:first-child){font-size:15px;min-height:40px}
#cai .rings{position:absolute;inset:0;overflow:hidden;pointer-events:none;opacity:0;transition:opacity 400ms}#cai.open .rings{opacity:1}#cai .rings i{position:absolute;left:-13px;top:-13px;width:26px;height:26px;border-radius:50%;border:2px solid #f0c661;box-shadow:0 0 0 2px rgba(9,15,29,.6),inset 0 0 0 1px rgba(9,15,29,.5)}#cai .rings b{display:none;position:absolute;left:28px;top:0;font:700 15.5px/22px var(--read,inherit);white-space:nowrap;color:#f7efdc;text-shadow:0 0 5px #0a1120,0 0 3px #0a1120,0 1px 2px #0a1120}#cai .rings .n b{display:block}#cai .rings .l b{left:auto;right:28px}#cai .rings i{font-style:normal}
#cai :focus-visible{outline:2px solid #e2c482;outline-offset:2px}@keyframes cai-in{from{opacity:0}}
@container (max-width:1000px) and (min-width:760px){#cai .res{width:320px}#cai .bar{gap:20px;padding:0 20px}}
@container (max-height:760px) and (min-width:760px){#cai{--cb:122px}#cai .tou{padding:16px 80px 50px 24px}#cai h2,:root.hz #cai h2{font-size:30px}#cai .big{font-size:104px}#cai .yr{top:4px;height:42px}#cai .yr b{font-size:36px}#cai .en{top:14px}#cai .res{top:14px;right:74px;width:360px;max-height:calc(100% - var(--cb) - 14px)}#cai .ac{padding-top:8px;gap:7px}#cai .tp{padding:12px 22px 6px}#cai .ye{font-size:38px}#cai .bd{padding:0 22px 6px}#cai .bd section{padding:6px 0 2px}#cai .ft{padding:8px 22px 14px;gap:8px}#cai .cl{font-size:15px}#cai li strong{font-size:15.500px}#cai .ft button,#cai .ft button:not(:first-child){min-height:38px;padding:2px 5px;font-size:14px;white-space:nowrap}#cai li:nth-child(4),#cai .my h3,#cai .my .nx{display:none}#cai .gr{height:44px;margin:0}#cai .gr i{max-height:20px}#cai li button{padding:2px 8px}}
@container (max-width:759px){#cai{--cb:204px}#cai .tou{padding:14px 66px 54px 18px;width:100%;max-width:none;background:linear-gradient(rgba(9,15,29,.92),rgba(9,15,29,.82) 58%,rgba(9,15,29,0))}#cai h2,:root.hz #cai h2{font-size:25px}#cai .no{font-size:14px}#cai .tip{font-size:14px}#cai .tip b{font-size:15.500px}#cai .foe{font-size:13.500px}#cai .x{right:10px;top:10px}#cai .bar{flex-direction:column;gap:0;padding:0 16px 14px;background:linear-gradient(rgba(11,21,38,0),rgba(11,21,38,.95) 14%,#0b1526 30%)}#cai .ru{flex:1}#cai .ac{flex-direction:row-reverse;width:auto;padding:0}#cai .ac button{flex:1}#cai .ac .h{min-height:44px}#cai .yr{top:16px}#cai .en{top:24px}#cai .en b{font-size:21px}#cai.done{--cb:112px}#cai .ac[hidden]{display:none!important}#cai.done .bar{padding-bottom:0}#cai.open .bar{background:#0b1526}#cai.done .en{top:12px}#cai .big{font-size:92px;top:15%}
#cai .res{left:0;right:0;top:auto;width:auto;max-height:none;bottom:var(--cb);height:min(calc(100% - var(--cb) - 250px),460px);box-shadow:0 -1px 0 rgba(226,196,130,.42)}#cai .tp{padding:12px 18px 4px}#cai .ye{font-size:34px}#cai .of{font-size:21px}#cai .bd{padding:0 18px 6px}#cai .ft{padding:8px 18px 4px;gap:8px}#cai .ft button,#cai .ft button:not(:first-child){font-size:14.500px;min-height:42px;padding:2px 6px}}
@container (max-height:480px) and (min-width:560px){#cai{--cb:104px}#cai .tou{padding:10px 70px 30px 20px}#cai h2,:root.hz #cai h2{font-size:22px}#cai .yr{top:0;height:34px}#cai .yr b{font-size:28px;min-width:70px}#cai .en{top:6px}#cai .en b{font-size:20px}#cai .res{top:8px;width:320px;max-height:calc(100% - var(--cb) - 8px)}#cai .ft button:first-child{grid-column:auto}#cai .ft{grid-template-columns:repeat(3,minmax(0,1fr));padding:6px 14px 8px}#cai .ft button:not(:first-child),#cai .ft button{font-size:13px;min-height:36px;padding:2px 4px;white-space:normal;line-height:1.2}#cai .fo{display:none}#cai .tou{padding:10px 150px 50px 20px;max-width:78%;-webkit-mask:linear-gradient(#000 calc(100% - 50px),transparent);mask:linear-gradient(#000 calc(100% - 50px),transparent);background:linear-gradient(90deg,rgba(9,15,29,.92),rgba(9,15,29,.8) 55%,rgba(9,15,29,0))}#cai .bar{background:linear-gradient(rgba(11,21,38,0),rgba(11,21,38,.95) 14%,#0b1526 34%)}#cai .big{font-size:72px;top:6%}}
@media (prefers-reduced-motion:reduce){#cai *{transition:none!important;animation:none!important}}`; document.head.append(st);
})();