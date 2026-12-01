// English | French | Vietnamese | Spanish | Korean | Arabic
window.I18N = Object.fromEntries(`killsWeeksMeasured|Weeks with kill data: {n} of {len}.|Semaines avec relevés : {n} sur {len}.|Tuần có dữ liệu: {n}/{len}.|Semanas con datos: {n} de {len}.|기록 있는 주: {len}주 중 {n}주.|أسابيع بها بيانات: {n} من {len}.
kills|Kills|Kills|Hạ gục|Bajas|처치|القتلى
killsPerDay|Kills per day|Kills par jour|Hạ gục mỗi ngày|Bajas por día|일일 처치 수|القتلى يومياً
killsWeekTotal|Week total|Total semaine|Tổng tuần|Total semana|주간 합계|مجموع الأسبوع
killsAllTime|All-time|Total à vie|Tổng mọi thời gian|Histórico|누적|الإجمالي
killsAlliance|Alliance kills|Kills de l’alliance|Hạ gục của liên minh|Bajas de la alianza|연맹 처치 수|قتلى التحالف
killsActive|Players with kills|Joueurs avec kills|Người có hạ gục|Jugadores con bajas|처치한 플레이어|لاعبون لديهم قتلى
killsBest|Top killer|Meilleur tueur|Hạ gục nhiều nhất|Máximo asesino|최다 처치|أعلى قاتل
killsLastSnapshot|Last snapshot|Dernier relevé|Lần ghi gần nhất|Última lectura|최근 기록|آخر قراءة
killsWaiting|Kills appear once two snapshots exist.|Les kills apparaîtront après le deuxième relevé.|Số hạ gục hiện sau khi có hai lần ghi.|Las bajas aparecen con dos lecturas.|두 번째 기록 이후 처치 수가 표시됩니다.|تظهر القتلى بعد قراءتين.
killsFull|Complete week (reset to reset).|Semaine complète (reset à reset).|Tuần đầy đủ (từ reset đến reset).|Semana completa (de reinicio a reinicio).|전체 주간(초기화~초기화).|أسبوع كامل (من إعادة الضبط إلى التالية).
killsPartial|Partial week: from {from} to {to}.|Semaine partielle : du {from} au {to}.|Tuần chưa đủ: từ {from} đến {to}.|Semana parcial: de {from} a {to}.|부분 주간: {from} ~ {to}.|أسبوع جزئي: من {from} إلى {to}.
killsHelp|A day is the difference between two snapshots taken after each 02:00 UTC reset. ~ means a snapshot was taken more than 1 h late. — means not measured.|Un jour est la différence entre les relevés pris après chaque reset de 02:00 UTC. ~ : un relevé a été pris plus d’1 h en retard. — : non mesuré.|Mỗi ngày là hiệu giữa hai lần ghi sau reset 02:00 UTC. ~: ghi trễ hơn 1 giờ. —: chưa đo.|Un día es la diferencia entre lecturas tomadas tras cada reinicio de las 02:00 UTC. ~: lectura con más de 1 h de retraso. —: sin medir.|하루는 매일 02:00 UTC 초기화 후 두 기록의 차이입니다. ~: 1시간 이상 늦은 기록. —: 미측정.|اليوم هو الفرق بين قراءتين بعد إعادة الضبط 02:00 UTC. ~: قراءة متأخرة أكثر من ساعة. —: غير مقاس.
killsApproxHelp|A snapshot was taken more than 1 h after the reset.|Un relevé a été pris plus d’1 h après le reset.|Một lần ghi trễ hơn 1 giờ sau reset.|Una lectura se tomó más de 1 h después del reinicio.|초기화 후 1시간 이상 지난 기록입니다.|أُخذت قراءة بعد أكثر من ساعة من إعادة الضبط.
duelSecured|7 points reached: duel won|7 points atteints : duel gagné|Đã đạt 7 điểm: thắng trận|7 puntos alcanzados: duelo ganado|7점 달성: 대결 승리|تم بلوغ 7 نقاط: فوز بالمواجهة
duelMissing|{n} points to go (7 to win)|Encore {n} points (7 pour gagner)|Còn {n} điểm (cần 7 để thắng)|Faltan {n} puntos (7 para ganar)|{n}점 남음 (7점이면 승리)|تبقى {n} نقاط (7 للفوز)
drawPosition|Draw|Tirage|Bốc thăm|Sorteo|추첨|القرعة
drawPositionHelp|Week-1 draw position; it orders every later pairing.|Position du tirage de la semaine 1 ; elle ordonne tous les appariements suivants.|Vị trí bốc thăm tuần 1; quyết định thứ tự ghép cặp sau đó.|Posición del sorteo de la semana 1; ordena los emparejamientos siguientes.|1주차 추첨 순서이며 이후 모든 대진 순서를 정합니다.|موقع القرعة في الأسبوع الأول؛ يحدد ترتيب المواجهات التالية.
status|Status|Statut|Trạng thái|Estado|상태|الحالة
status_safe|Safe|Maintenu|An toàn|A salvo|잔류 확정|في أمان
status_risk|At risk|En danger|Nguy hiểm|En riesgo|위험|في خطر
status_down|Relegated|Relégué|Xuống hạng|Descendido|강등|هابط
status_up|Promoted|Promu|Thăng hạng|Ascendido|승급|صاعد
safeAt|Safe from|Maintien dès|An toàn từ|A salvo desde|잔류 기준|الأمان ابتداءً من
nextIfWin|If we win, next opponent:|Si victoire, prochain adversaire :|Nếu thắng, đối thủ tiếp theo:|Si ganamos, próximo rival:|이기면 다음 상대:|إن فزنا، الخصم التالي:
nextIfLose|If we lose:|Si défaite :|Nếu thua:|Si perdemos:|지면:|إن خسرنا:
bracketHelp|Week 1 is drawn at random; then 1v2, 3v4… within each group of identical results, in draw order. Relegation and promotion count wins. Next opponents assume the current duel-point leads hold.|Semaine 1 tirée au sort ; ensuite 1 contre 2, 3 contre 4… dans chaque groupe de résultats identiques, dans l’ordre du tirage. Montée et descente comptent les victoires. Le prochain adversaire suppose que les avances actuelles en points de duel tiennent.|Tuần 1 bốc thăm ngẫu nhiên; sau đó 1 gặp 2, 3 gặp 4… trong mỗi nhóm cùng kết quả, theo thứ tự bốc thăm. Thăng/xuống hạng tính theo số trận thắng. Đối thủ tiếp theo giả định lợi thế điểm đối đầu hiện tại giữ nguyên.|Semana 1 por sorteo; luego 1 contra 2, 3 contra 4… dentro de cada grupo de resultados iguales, en orden de sorteo. Ascenso y descenso cuentan victorias. El próximo rival supone que se mantienen las ventajas actuales en puntos de duelo.|1주차는 무작위 추첨, 이후 같은 결과 그룹 안에서 추첨 순서대로 1대2, 3대4…로 대결합니다. 승급·강등은 승리 수로 정해집니다. 다음 상대는 현재 대결 점수 우세가 유지된다고 가정합니다.|الأسبوع الأول بالقرعة؛ ثم 1 ضد 2، 3 ضد 4… داخل كل مجموعة نتائج متطابقة وبترتيب القرعة. الصعود والهبوط يحتسبان بالانتصارات. الخصم التالي يفترض استمرار التقدم الحالي بنقاط المواجهة.
results|Results|Résultats|Kết quả|Resultados|결과|النتائج
finishedWeeksHelp|Points, days won and average score count finished weeks only.|Points, jours gagnés et score moyen ne comptent que les semaines terminées.|Điểm, ngày thắng và điểm trung bình chỉ tính các tuần đã kết thúc.|Puntos, días ganados y media solo cuentan semanas terminadas.|점수, 승리한 날, 평균 점수는 끝난 주만 계산합니다.|النقاط والأيام المكسوبة والمتوسط تحتسب الأسابيع المنتهية فقط.
leagueGroup|Group|Groupe|Nhóm|Grupo|그룹|المجموعة
leagueStandings|Group standings|Classement du groupe|Bảng xếp hạng nhóm|Clasificación del grupo|그룹 순위|ترتيب المجموعة
alliance|Alliance|Alliance|Liên minh|Alianza|연맹|التحالف
wins|Wins|Victoires|Trận thắng|Victorias|승리|الانتصارات
weekAbbr|W|S|T|S|주|أ
duelPoints|Duel points|Points de duel|Điểm đối đầu|Puntos de duelo|대결 점수|نقاط المواجهة
zoneUp|Promotion zone|Zone de montée|Vùng thăng hạng|Zona de ascenso|승급 구역|منطقة الصعود
zoneDown|Relegation zone|Zone de descente|Vùng xuống hạng|Zona de descenso|강등 구역|منطقة الهبوط
leagueJourney|Our duels|Nos duels|Các trận của chúng ta|Nuestros duelos|우리의 대결|مواجهاتنا
daysWon|Days won|Jours gagnés|Ngày thắng|Días ganados|승리한 날|الأيام المكسوبة
allianceScore|Average alliance score|Score moyen d’alliance|Điểm liên minh trung bình|Media de puntos de alianza|평균 연맹 점수|متوسط نقاط التحالف
gap|Gap|Écart|Chênh lệch|Diferencia|차이|الفارق
won|Won|Gagné|Thắng|Ganado|승리|فوز
lost|Lost|Perdu|Thua|Perdido|패배|خسارة
inProgress|In progress|En cours|Đang diễn ra|En curso|진행 중|جارٍ
allDuels|All group duels|Tous les duels du groupe|Tất cả trận trong nhóm|Todos los duelos del grupo|그룹 전체 대결|كل مواجهات المجموعة
groupStrength|Average alliance score per week|Score moyen d’alliance par semaine|Điểm liên minh trung bình mỗi tuần|Media semanal de puntos de alianza|주간 평균 연맹 점수|متوسط نقاط التحالف أسبوعياً
leagueMvp|Top players this league|Meilleurs joueurs de la ligue|Người chơi xuất sắc của giải|Mejores jugadores de la liga|이번 리그 최고 플레이어|أفضل لاعبي الدوري
weeksPlayed|Weeks with a score|Semaines avec score|Tuần có điểm|Semanas con puntos|점수 있는 주|أسابيع بنقاط
relegationGap|Wins over the relegation line|Victoires d’avance sur la descente|Số trận thắng hơn vạch xuống hạng|Victorias sobre el descenso|강등선 대비 승리 차|الانتصارات فوق خط الهبوط
remainingWeeks|Weeks remaining|Semaines restantes|Tuần còn lại|Semanas restantes|남은 주|الأسابيع المتبقية
leagueHistory|League history|Historique des ligues|Lịch sử giải|Historial de ligas|리그 기록|سجل الدوريات
finalPosition|Position|Position|Vị trí|Posición|순위|المركز
leagueEstimate|The gap to relegation counts wins only; the game also ranks by other criteria (duel points…).|L’écart avec la descente ne compte que les victoires ; le jeu départage aussi selon d’autres critères (points de duel…).|Khoảng cách xuống hạng chỉ tính số trận thắng; trò chơi còn xếp hạng theo tiêu chí khác (điểm đối đầu…).|La diferencia con el descenso solo cuenta victorias; el juego también clasifica por otros criterios (puntos de duelo…).|강등 차이는 승리 수만 계산합니다. 게임은 다른 기준(대결 점수 등)으로도 순위를 정합니다.|الفارق عن الهبوط يحسب الانتصارات فقط؛ تعتمد اللعبة أيضاً معايير أخرى (نقاط المواجهة…).
leagueObserved|Read in game on|Lu en jeu le|Đọc trong trò chơi lúc|Leído en el juego el|게임에서 읽은 시각|قُرئ في اللعبة في
league|League|Ligue|Giải|Liga|리그|الدوري
leagueAbbr|L|L|G|L|리그|د
leagueWeek|Week {w}/{len}|Semaine {w}/{len}|Tuần {w}/{len}|Semana {w}/{len}|{w}/{len}주차|الأسبوع {w}/{len}
leagueShort|L{n} W{w}|L{n} S{w}|G{n} T{w}|L{n} S{w}|L{n} {w}주|د{n} أ{w}
currentLeague|Current league|Ligue en cours|Giải hiện tại|Liga actual|현재 리그|الدوري الحالي
prevLeague|Previous league|Ligue précédente|Giải trước|Liga anterior|이전 리그|الدوري السابق
weekStrategy|Week strategy|Stratégie des semaines|Chiến lược tuần|Estrategia semanal|주간 전략|استراتيجية الأسبوع
tagPush|Push weeks|Semaines push|Tuần push|Semanas push|푸시 주간|أسابيع الدفع
tagSave|Save weeks|Semaines save|Tuần save|Semanas save|세이브 주간|أسابيع الادخار
push|Push|Push|Push|Push|푸시|دفع
save|Save|Save|Save|Save|세이브|ادخار
leagueTotals|Weekly totals by league|Totaux hebdo par ligue|Tổng tuần theo giải|Totales semanales por liga|리그별 주간 합계|المجاميع الأسبوعية حسب الدوري
distRange|Min–max|Min–max|Thấp nhất–cao nhất|Mín–máx|최소–최대|الأدنى–الأعلى
distMiddle|Middle 50% (P25–P75)|50 % centraux (P25–P75)|50% ở giữa (P25–P75)|50 % central (P25–P75)|중앙 50% (P25–P75)|الـ50٪ الوسطى (P25–P75)
distMin|Minimum|Minimum|Thấp nhất|Mínimo|최소|الحد الأدنى
distMax|Maximum|Maximum|Cao nhất|Máximo|최대|الحد الأعلى
distQ1|25th percentile|25e percentile|Phân vị 25|Percentil 25|25백분위수|المئين 25
distQ3|75th percentile|75e percentile|Phân vị 75|Percentil 75|75백분위수|المئين 75
sheetAggregation|Score aggregation|Agrégation des scores|Cách tổng hợp điểm|Agregación de puntos|점수 집계|تجميع النقاط
sheetCumulative|Cumulative|Cumul|Tổng cộng|Acumulado|누적|تراكمي
sheetOfficialMean|Official weekly average|Moyenne hebdo officielle|Trung bình tuần chính thức|Media semanal oficial|공식 주간 평균|متوسط النقاط الأسبوعية الرسمية
sheetProvisionalMean|Provisional weekly average|Moyenne hebdo provisoire|Trung bình tuần tạm tính|Media semanal provisional|잠정 주간 평균|متوسط أسبوعي مؤقت
sheetDisplayedMedian|Median displayed score|Médiane des scores affichés|Trung vị điểm hiển thị|Mediana de puntos mostrados|표시 점수 중앙값|وسيط النقاط المعروضة
sheetAverageHelp|Day columns and the weekly score show averages of recorded values only. The alliance total above remains cumulative.|Les jours et le score hebdomadaire affichent les moyennes des valeurs renseignées. Le total de l’alliance ci-dessus reste cumulé.|Các cột ngày và điểm tuần hiển thị trung bình các giá trị đã ghi. Tổng liên minh ở trên vẫn là tổng cộng.|Los días y la puntuación semanal muestran medias de los valores registrados. El total de la alianza sigue siendo acumulado.|요일과 주간 점수는 기록된 값의 평균입니다. 위의 연맹 합계는 누적입니다.|تعرض الأيام والنقاط الأسبوعية متوسط القيم المسجلة فقط. يظل مجموع التحالف أعلاه تراكمياً.
sheetCumulativeHelp|Day columns and the weekly score show sums of recorded values only.|Les jours et le score hebdomadaire affichent les cumuls des valeurs renseignées.|Các cột ngày và điểm tuần hiển thị tổng các giá trị đã ghi.|Los días y la puntuación semanal muestran las sumas de los valores registrados.|요일과 주간 점수는 기록된 값의 합계입니다.|تعرض الأيام والنقاط الأسبوعية مجموع القيم المسجلة فقط.
sheetAggregateHeatHelp|Colors always use the average recorded score for each weekday against the daily goal (or against other players if no goal is set). Gray = missing.|Les couleurs utilisent toujours la moyenne du jour comparée à l’objectif journalier (ou aux autres joueurs sans objectif). Gris = manquant.|Màu luôn dựa trên điểm trung bình theo thứ so với mục tiêu ngày (hoặc người chơi khác nếu không đặt mục tiêu). Xám = thiếu.|Los colores siempre usan la media de cada día frente a la meta diaria (o a otros jugadores si no hay meta). Gris = ausente.|색상은 요일별 평균을 일일 목표(목표가 없으면 다른 플레이어)와 비교합니다. 회색은 누락입니다.|تعتمد الألوان دائماً على متوسط اليوم مقارنة بالهدف اليومي (أو باللاعبين الآخرين إن لم يحدد هدف). الرمادي = مفقود.
settings|Settings|Réglages|Cài đặt|Ajustes|설정|الإعدادات
sheetRunningTotal|Provisional total|Total provisoire|Tổng tạm tính|Total provisional|잠정 합계|المجموع المؤقت
sheetOfficialTotal|Official total|Total officiel|Tổng chính thức|Total oficial|공식 합계|المجموع الرسمي
sheetSelectedWeeks|weeks selected|semaines sélectionnées|tuần đã chọn|semanas seleccionadas|선택한 주|أسابيع محددة
sheetAllPlayers|All players|Tous les joueurs|Tất cả người chơi|Todos los jugadores|모든 플레이어|كل اللاعبين
sheetRecentPlayers|Recent scores only|Scores récents uniquement|Chỉ điểm gần đây|Solo puntos recientes|최근 점수만|النقاط الأخيرة فقط
sheetLastDaily|Last daily score|Dernier score journalier|Điểm ngày gần nhất|Último punto diario|최근 일일 점수|آخر نقاط يومية
scores|Scores|Scores|Điểm VS|Puntuaciones|점수|النقاط
sheetDaily|Daily scores|Scores journaliers|Điểm theo ngày|Puntos diarios|일일 점수|النقاط اليومية
sheetPerformance|Performance|Performances|Hiệu suất|Rendimiento|성과|الأداء
sheetGoals|Daily goals met|Objectifs journaliers|Mục tiêu ngày đạt|Metas diarias logradas|일일 목표 달성|الأهداف اليومية المحققة
sheetRankChange|Rank change|Évolution du rang|Thay đổi hạng|Cambio de rango|순위 변동|تغير الترتيب
sheetMedian|Median score|Score médian|Điểm trung vị|Puntuación mediana|중앙 점수|وسيط النقاط
sheetExportSelection|Export selection CSV|Exporter la période CSV|Xuất kỳ CSV|Exportar período CSV|선택 기간 CSV|تصدير الفترة CSV
sheetMeansHelp|With multiple weeks, day columns show the mean of recorded scores for each weekday.|Sur plusieurs semaines, les colonnes journalières affichent la moyenne des scores renseignés par jour de la semaine.|Với nhiều tuần, mỗi cột ngày hiển thị trung bình điểm đã ghi theo thứ.|Con varias semanas, las columnas diarias muestran la media registrada por día de la semana.|여러 주 선택 시 요일별 기록 점수의 평균을 표시합니다.|عند اختيار عدة أسابيع تعرض الأعمدة متوسط النقاط المسجلة لكل يوم من الأسبوع.
sheetTrendHelp|For one week, change compares the previous week: official totals if available, otherwise matching recorded weekdays. For multiple weeks, change compares the last two official weeks.|Sur une semaine, évolution par rapport à la précédente : totaux officiels si disponibles, sinon jours renseignés comparables. Sur plusieurs semaines, les deux dernières semaines officielles sont comparées.|Một tuần: so với tuần trước, dùng tổng chính thức nếu có, nếu không dùng các ngày tương ứng đã ghi. Nhiều tuần: so hai tuần chính thức cuối.|Una semana: comparación con la anterior, con totales oficiales o días registrados coincidentes. Varias semanas: las dos últimas oficiales.|한 주는 이전 주와 공식 합계 또는 동일 요일 기록을 비교합니다. 여러 주는 마지막 두 공식 주를 비교합니다.|لأسبوع واحد تتم المقارنة بالأسبوع السابق بالمجموع الرسمي أو بالأيام المسجلة المتطابقة. ولعدة أسابيع تتم مقارنة آخر أسبوعين رسميين.
sheetCalendar|VS calendar|Calendrier VS|Lịch VS|Calendario VS|VS 달력|تقويم VS
sheetCalendarHelp|Click a week; Shift-click a range; Ctrl/⌘-click to add or remove a week.|Clique sur une semaine ; Maj + clic pour une plage ; Ctrl/⌘ + clic pour ajouter ou retirer une semaine.|Nhấp tuần; Shift + nhấp để chọn khoảng; Ctrl/⌘ + nhấp để thêm hoặc bỏ tuần.|Pulsa una semana; Mayús + clic para un intervalo; Ctrl/⌘ + clic para añadir o quitar una semana.|주를 클릭하고 Shift+클릭으로 범위를 선택하거나 Ctrl/⌘+클릭으로 주를 추가 또는 제거합니다.|اضغط أسبوعاً، ومع Shift لاختيار نطاق، ومع Ctrl/⌘ لإضافة أسبوع أو إزالته.
sheetLatest|Latest recorded week|Dernière semaine importée|Tuần ghi nhận mới nhất|Última semana registrada|최근 기록 주|آخر أسبوع مسجّل
sheetRecorded|Recorded sum|Cumul enregistré|Tổng đã ghi|Suma registrada|기록 합계|المجموع المسجّل
sheetCoverage|Days recorded|Jours renseignés|Số ngày ghi nhận|Días registrados|기록 일수|الأيام المسجّلة
sheetOfficialCoverage|Official scores recorded|Scores officiels renseignés|Điểm chính thức đã ghi|Puntos oficiales registrados|공식 점수 기록 수|النتائج الرسمية المسجّلة
sheetOfficial|Official scores available|Scores officiels disponibles|Có điểm chính thức|Puntos oficiales disponibles|공식 점수 있음|النتائج الرسمية متاحة
sheetProvisional|Daily data only|Données journalières uniquement|Chỉ có điểm ngày|Solo datos diarios|일일 점수만 있음|بيانات يومية فقط
sheetMissingHelp|Dash = not recorded, not zero. Provisional totals use recorded daily scores only.|Tiret = non renseigné, pas zéro. Les cumuls provisoires utilisent seulement les scores journaliers connus.|Gạch ngang = chưa ghi, không phải 0. Tổng tạm tính chỉ dùng điểm ngày đã ghi.|Guion = sin registro, no cero. Los totales provisionales usan solo puntos diarios registrados.|대시 = 미기록, 0 아님. 잠정 합계는 기록된 일일 점수만 사용합니다.|الشرطة تعني غير مسجّل، لا صفراً. تستخدم المجاميع المؤقتة النقاط اليومية المسجلة فقط.
sheetIndependent|Calendar uses all players recorded in the chosen week.|Le calendrier affiche tous les joueurs référencés cette semaine.|Lịch hiển thị tất cả người chơi ghi nhận trong tuần đã chọn.|El calendario incluye todos los jugadores registrados en la semana elegida.|달력은 선택한 주에 기록된 모든 플레이어를 표시합니다.|يعرض التقويم جميع اللاعبين المسجّلين في الأسبوع المختار.
sheetExport|Export week CSV|Exporter la semaine (CSV)|Xuất tuần CSV|Exportar semana CSV|주간 CSV 내보내기|تصدير الأسبوع CSV
sheetPositionHelp|# = rank among all recorded players by|# = rang parmi tous les joueurs référencés selon|# = hạng trong toàn bộ người chơi ghi nhận theo|# = puesto entre todos los jugadores registrados por|# = 전체 기록 플레이어 중 순위 기준|# = الترتيب بين جميع اللاعبين المسجّلين حسب
sheetTotalsHelp|Totals and recorded counts cover the full week, not just search results.|Les totaux et compteurs concernent la semaine entière, pas seulement la recherche.|Tổng và số lượng ghi nhận tính cả tuần, không chỉ kết quả tìm kiếm.|Los totales y recuentos abarcan toda la semana, no solo la búsqueda.|합계와 기록 수는 검색 결과가 아닌 전체 주 기준입니다.|المجاميع والأعداد تخص الأسبوع كاملاً، لا نتائج البحث فقط.
sheetHistory|Historical daily analysis|Analyse journalière historique|Phân tích ngày theo lịch sử|Análisis diario histórico|일별 기록 분석|التحليل اليومي التاريخي
sheetHistoryHelp|These charts follow the period and player filters above, not the calendar.|Ces graphiques suivent les filtres de période et de joueurs en haut, pas le calendrier.|Các biểu đồ theo bộ lọc kỳ và người chơi phía trên, không theo lịch.|Estos gráficos siguen los filtros de período y jugadores de arriba, no el calendario.|그래프는 달력이 아닌 상단 기간 및 플레이어 필터를 따릅니다.|تتبع هذه الرسوم مرشحات الفترة واللاعبين أعلاه، لا التقويم.
exportData|Export data|Exporter les données|Xuất dữ liệu|Exportar datos|데이터 내보내기|تصدير البيانات
exportHelp|All history. Import the player UID column as text in spreadsheets to preserve every digit.|Tout l’historique. Importez la colonne UID comme texte dans les tableurs pour conserver tous les chiffres.|Toàn bộ lịch sử. Nhập cột UID dưới dạng văn bản trong bảng tính để giữ nguyên mọi chữ số.|Todo el historial. Importa la columna UID como texto en hojas de cálculo para conservar todos los dígitos.|전체 기록. 모든 숫자를 보존하려면 스프레드시트에서 UID 열을 텍스트로 가져오세요.|كل السجل. استورد عمود معرف اللاعب كنص في جداول البيانات للحفاظ على جميع الأرقام.
latestImport|Current week|Semaine en cours|Tuần hiện tại|Semana actual|이번 주|الأسبوع الحالي
latestOfficialWeek|Latest official-score week in period|Dernière semaine avec scores officiels de la période|Tuần cuối có điểm chính thức trong kỳ|Última semana del período con puntos oficiales|기간 내 최근 공식 점수 기록 주|آخر أسبوع في الفترة بنقاط رسمية
noneOfficial|None available|Aucune disponible|Không có|Ninguna disponible|없음|لا يوجد
dailyOnlyNotice|Weeks without official totals contribute daily data only.|Les semaines sans scores officiels alimentent uniquement les statistiques journalières.|Tuần chưa có tổng điểm chính thức chỉ góp vào thống kê ngày.|Las semanas sin totales oficiales solo aportan datos diarios.|공식 주간 점수가 없는 주는 일일 통계에만 포함됩니다.|الأسابيع دون مجموع رسمي تدخل في الإحصاءات اليومية فقط.
periodDailyTotal|Daily totals across selected period|Totaux journaliers sur la période|Tổng điểm theo ngày trong kỳ|Totales diarios del período seleccionado|선택 기간 요일별 합계|المجاميع اليومية للفترة المحددة
periodDailyMean|Daily average across selected period|Moyenne journalière sur la période|Điểm trung bình theo ngày trong kỳ|Media diaria del período seleccionado|선택 기간 요일별 평균|المتوسط اليومي للفترة المحددة
profileDailyEvolution|Daily evolution|Évolution journalière|Diễn biến theo ngày|Evolución diaria|일일 점수 변화|التطور اليومي
latestDailyWeek|Daily scores — last week in period|Scores journaliers — dernière semaine de la période|Điểm ngày — tuần cuối kỳ|Puntos diarios — última semana del período|일일 점수 — 기간 마지막 주|النقاط اليومية — آخر أسبوع في الفترة
overview|Overview|Vue générale|Tổng quan|Resumen|개요|نظرة عامة
leaderboard|Leaderboard|Classement|Bảng xếp hạng|Clasificación|순위표|الترتيب
players|Players|Joueurs|Người chơi|Jugadores|플레이어|اللاعبون
daily|Daily analysis|Analyse journalière|Phân tích theo ngày|Análisis diario|일별 분석|التحليل اليومي
activity|Activity|Participation|Tham gia|Participación|참여도|المشاركة
period|Period|Période|Khoảng thời gian|Período|기간|الفترة
from|From|Du|Từ|Desde|시작|من
to|To|Au|Đến|Hasta|종료|إلى
scope|Players included|Joueurs inclus|Người chơi được tính|Jugadores incluidos|포함할 플레이어|اللاعبون المشمولون
all|All history|Tout l’historique|Toàn bộ lịch sử|Todo el historial|전체 기록|كل السجل
last1|Last week|Semaine précédente|Tuần trước|Semana pasada|지난주|الأسبوع الماضي
last4|Last 4 weeks|4 dernières semaines|4 tuần gần nhất|Últimas 4 semanas|최근 4주|آخر 4 أسابيع
custom|Custom|Personnalisée|Tùy chọn|Personalizado|사용자 지정|مخصص
recent|Score in latest week of period (daily or weekly)|Score dans la dernière semaine (jour ou semaine)|Có điểm ngày hoặc tuần trong tuần cuối kỳ|Puntos diarios o semanales en la última semana del período|기간 마지막 주에 일일 또는 주간 점수 있음|نقاط يومية أو أسبوعية في آخر أسبوع من الفترة
any|All players in period|Tous les joueurs de la période|Mọi người chơi trong kỳ|Todos los jugadores del período|기간 내 모든 플레이어|كل لاعبي الفترة
dailyGoal|Daily goal (M)|Objectif journalier (M)|Mục tiêu ngày (M)|Meta diaria (M)|일일 목표 (백만)|الهدف اليومي (مليون)
weeklyGoal|Weekly goal (M)|Objectif hebdo (M)|Mục tiêu tuần (M)|Meta semanal (M)|주간 목표 (백만)|الهدف الأسبوعي (مليون)
reset|Reset|Réinitialiser|Đặt lại|Restablecer|초기화|إعادة ضبط
foot|Official weekly scores and daily scores are separate. Missing values are not zero; participation does not prove membership or inactivity.|Scores hebdomadaires officiels et journaliers distincts. Une valeur manquante n’est pas un zéro ; la participation ne prouve ni l’appartenance ni l’inactivité.|Điểm tuần chính thức và điểm ngày được tách riêng. Thiếu dữ liệu không phải bằng 0; tham gia không chứng minh tư cách thành viên hay không hoạt động.|Las puntuaciones semanales oficiales y diarias son distintas. Los datos ausentes no son ceros; la participación no prueba pertenencia ni inactividad.|공식 주간 점수와 일일 점수는 별개입니다. 누락값은 0이 아니며 참여 기록은 소속이나 비활동을 증명하지 않습니다.|النقاط الأسبوعية الرسمية واليومية منفصلة. القيم المفقودة ليست صفراً؛ المشاركة لا تثبت العضوية أو الخمول.
weekly|Weekly score|Score hebdomadaire|Điểm tuần|Puntuación semanal|주간 점수|النقاط الأسبوعية
avg|Average|Moyenne|Trung bình|Promedio|평균|المتوسط
median|Median|Médiane|Trung vị|Mediana|중앙값|الوسيط
best|Best week|Meilleure semaine|Tuần tốt nhất|Mejor semana|최고 주|أفضل أسبوع
latest|Latest score|Dernier score|Điểm mới nhất|Última puntuación|최근 점수|آخر نقاط
change|Last vs previous week|Dernière vs précédente|Tuần cuối so với tuần trước|Última vs anterior|직전 주 대비|الأخير مقابل السابق
weeks|Weeks scored|Semaines renseignées|Số tuần có điểm|Semanas con datos|점수 기록 주|أسابيع مسجلة
player|Player|Joueur|Người chơi|Jugador|플레이어|اللاعب
search|Search player or former name|Rechercher joueur ou ancien nom|Tìm người chơi hoặc tên cũ|Buscar jugador o nombre anterior|플레이어 또는 이전 이름 검색|ابحث عن لاعب أو اسم سابق
rank|Official rank|Rang officiel|Hạng chính thức|Rango oficial|공식 순위|الترتيب الرسمي
share|Contribution|Contribution|Đóng góp|Contribución|기여도|المساهمة
trend|Trend|Tendance|Xu hướng|Tendencia|추세|الاتجاه
regularity|Variation (CV)|Variation (CV)|Biến động (CV)|Variación (CV)|변동계수 (CV)|معامل الاختلاف
cvHelp|Lower CV = more stable weekly scores; needs at least 2 scores and a positive mean.|CV faible = scores plus stables ; au moins 2 scores et une moyenne positive.|CV thấp = điểm ổn định hơn; cần ít nhất 2 điểm và trung bình dương.|CV bajo = más estabilidad; requiere al menos 2 puntuaciones y media positiva.|CV가 낮을수록 안정적이며 점수 2개 이상과 양의 평균이 필요합니다.|انخفاض المعامل يعني استقراراً أكبر؛ يلزم تسجيل نقطتين على الأقل ومتوسط موجب.
weeklyHit|Weekly goals met|Objectifs hebdo atteints|Đạt mục tiêu tuần|Metas semanales logradas|주간 목표 달성|الأهداف الأسبوعية المحققة
dailyHit|Daily goals met|Objectifs jour atteints|Đạt mục tiêu ngày|Metas diarias logradas|일일 목표 달성|الأهداف اليومية المحققة
unknown|No data|Pas de données|Không có dữ liệu|Sin datos|데이터 없음|لا بيانات
participants|Players with score|Joueurs avec score|Người chơi có điểm|Jugadores con datos|점수 기록 플레이어|لاعبون لديهم نقاط
total|Total score|Score total|Tổng điểm|Puntuación total|총점|مجموع النقاط
weeklyEvolution|Weekly evolution|Évolution hebdomadaire|Diễn biến theo tuần|Evolución semanal|주간 변화|التطور الأسبوعي
perPlayer|Scores per player|Scores par joueur|Điểm mỗi người chơi|Puntos por jugador|플레이어별 점수|النقاط لكل لاعب
dayAverage|Average by day|Moyenne par jour|Trung bình theo ngày|Promedio por día|요일별 평균|المتوسط حسب اليوم
coverage|Data coverage|Couverture des données|Độ đầy đủ dữ liệu|Cobertura de datos|데이터 범위|تغطية البيانات
selectPlayer|Select a player|Sélectionner un joueur|Chọn người chơi|Seleccionar jugador|플레이어 선택|اختر لاعباً
aliases|Name history|Historique des noms|Lịch sử tên|Historial de nombres|이름 기록|سجل الأسماء
compare|Compare players|Comparer les joueurs|So sánh người chơi|Comparar jugadores|플레이어 비교|مقارنة اللاعبين
add|Add|Ajouter|Thêm|Añadir|추가|إضافة
remove|Remove|Retirer|Xóa|Quitar|삭제|إزالة
heatmap|Daily heatmap|Heatmap journalière|Bản đồ nhiệt theo ngày|Mapa de calor diario|일별 히트맵|خريطة حرارية يومية
heatHelp|With a daily goal, color indicates goal attainment; otherwise it compares scores within each day. Gray = missing.|Avec objectif, couleur selon l’atteinte ; sinon comparaison au sein de chaque journée. Gris = manquant.|Có mục tiêu: màu theo mức đạt; nếu không, so sánh trong từng ngày. Xám = thiếu.|Con meta, color por cumplimiento; sin meta, comparación dentro de cada día. Gris = ausente.|목표가 있으면 달성률, 없으면 같은 요일 내 비교. 회색은 누락.|مع الهدف يدل اللون على تحقيقه، وإلا يقارن النقاط في اليوم نفسه. الرمادي يعني مفقوداً.
week|Week|Semaine|Tuần|Semana|주|أسبوع
meanDaily|Daily mean|Moyenne journalière|Trung bình ngày|Media diaria|일일 평균|المتوسط اليومي
rankEvolution|Rank evolution|Évolution du rang|Diễn biến hạng|Evolución del rango|순위 변화|تطور الترتيب
scoreDistribution|Latest score distribution|Distribution des derniers scores|Phân bố điểm tuần cuối|Distribución de últimas puntuaciones|최근 점수 분포|توزيع آخر النقاط
lastSeen|Last recorded score|Dernier score renseigné|Điểm ghi nhận cuối|Último punto registrado|최근 점수 기록|آخر نقطة مسجلة
missingWeeks|Missing weekly scores|Scores hebdo manquants|Thiếu điểm tuần|Puntuaciones semanales ausentes|누락 주간 점수|نقاط أسبوعية مفقودة
record|Record|Record|Kỷ lục|Récord|최고 기록|الرقم القياسي
rolling|4-week rolling average|Moyenne glissante 4 semaines|Trung bình trượt 4 tuần|Media móvil de 4 semanas|4주 이동평균|متوسط متحرك 4 أسابيع
noGoal|Set a goal to see attainment rates. Goals are saved in this browser only.|Définis un objectif pour afficher les taux. Objectifs conservés dans ce navigateur uniquement.|Đặt mục tiêu để xem tỷ lệ đạt. Chỉ lưu trong trình duyệt này.|Define una meta para ver tasas. Se guarda solo en este navegador.|목표를 설정하면 달성률을 볼 수 있습니다. 이 브라우저에만 저장됩니다.|حدد هدفاً لعرض نسب الإنجاز. تحفظ الأهداف في هذا المتصفح فقط.
empty|No matching data|Aucune donnée correspondante|Không có dữ liệu phù hợp|No hay datos coincidentes|일치하는 데이터 없음|لا توجد بيانات مطابقة
weeklyCount|Weekly scores / listed players|Scores hebdo / joueurs listés|Điểm tuần / người chơi trong danh sách|Puntuaciones semanales / jugadores listados|주간 점수 / 목록 인원|النقاط الأسبوعية / اللاعبون المدرجون
sumDaily|Daily total|Total journalier|Tổng điểm ngày|Total diario|일일 총점|المجموع اليومي
observations|Observed scores|Scores observés|Điểm quan sát|Puntuaciones observadas|관측 점수|النقاط المرصودة
latestWeek|Last week in period|Dernière semaine de la période|Tuần cuối kỳ|Última semana del período|기간 마지막 주|آخر أسبوع في الفترة
sortHelp|Click a column heading to sort. Click a player to open their profile.|Clique sur un en-tête pour trier et sur un joueur pour ouvrir sa fiche.|Nhấp tiêu đề để sắp xếp và người chơi để mở hồ sơ.|Pulsa una cabecera para ordenar y un jugador para abrir su ficha.|열 제목을 눌러 정렬하고 플레이어를 눌러 프로필을 엽니다.|اضغط عنوان العمود للترتيب واللاعب لفتح ملفه.
latestTotal|Latest weekly total|Total de la dernière semaine|Tổng tuần cuối|Total de la última semana|최근 주 총점|مجموع الأسبوع الأخير
averageTotal|Average weekly total|Total hebdomadaire moyen|Tổng tuần trung bình|Total semanal medio|평균 주간 총점|متوسط المجموع الأسبوعي
latestMedian|Latest player median|Médiane des joueurs (dernière semaine)|Trung vị người chơi tuần cuối|Mediana de jugadores (última semana)|최근 주 플레이어 중앙값|وسيط اللاعبين في آخر أسبوع
profileHistory|Weekly history|Historique hebdomadaire|Lịch sử tuần|Historial semanal|주간 기록|السجل الأسبوعي
heatMode|Heatmap scale|Échelle de la heatmap|Thang bản đồ nhiệt|Escala del mapa|히트맵 척도|مقياس الخريطة
weekAvg|Weekly mean|Moyenne hebdomadaire|Trung bình tuần|Media semanal|주간 평균|المتوسط الأسبوعي
observed|Observed|Observés|Quan sát|Observados|관측됨|مرصود
missing|Missing|Manquants|Thiếu|Ausentes|누락|مفقود
notes|Scores shown in millions (M) or billions (B).|Scores en millions (M) ou milliards (B).|Điểm tính theo triệu (M) hoặc tỷ (B).|Puntos en millones (M) o miles de millones (B).|점수 단위: 백만(M), 십억(B).|النقاط بالملايين (M) أو المليارات (B).`.split('\n').map(line=>{const [k,...v]=line.split('|');return [k,Object.fromEntries(['en','fr','vi','es','ko','ar'].map((l,i)=>[l,v[i]]))]}));
