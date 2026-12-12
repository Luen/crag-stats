# 클라이밍 지도

지도 및 섹터 페이지에서는 전 세계에서 등반한 위치를 확인할 수 있습니다. 빛나는 마커는 재등을 포함해 기록된 등반 횟수가 많을수록 크기가 커지고 더 밝게 빛납니다. 표시되는 횟수는 고유 루트 수가 아니며, 값 표에는 두 지표가 모두 나열됩니다.

Select **Heatmap** to see where your filtered ascents are concentrated. Warmer colours show areas with more ascents nearby. Select **Places** to return to the markers. Both views keep the same zoom and position.

Nearby places form clusters at lower zoom levels. 지도를 확대하여 분리하거나, 마커를 선택해 개별 장소와 정확한 횟수를 확인하세요. Drag to pan, use two fingers to pan on touchscreens, or use the map's navigation buttons. **Fit places** frames your filtered locations using the shortest longitude arc, including across the international date line.

Filter by date range, style, and venue (indoor, outdoor, or all). 날짜 범위에는 시작일과 종료일이 모두 포함되며, 날짜 범위가 설정된 경우 불완전한 날짜는 제외됩니다. 스타일은 로그북과 마찬가지로 등반 스타일 또는 루트 스타일 중 하나와 일치하면 적용됩니다. 각 장소는 정렬, 페이지 이동 및 양식 제출 후에도 유지되는 정확한 필터링된 로그북 쿼리로 연결됩니다. 클러스터는 혼동을 줄 수 있는 결합된 이름 필터를 생성하는 대신 포함된 개별 장소 목록을 표시합니다.

안정적인 제공자 지역 ID를 통해 이름이 변경된 지역은 하나로 유지되고, 이름이 같은 암장은 별도로 구분됩니다. 지역 ID가 없는 경우 제공자, 정규화된 국가/이름 및 반올림된 좌표를 기준으로 그룹화하며, 이름이 없는 장소는 루트 식별 정보를 기준으로 삼습니다. 상위 서비스의 임시 보관 지역인 "To be deleted"는 지도 장소 및 암장 목록에서 제외되며, 해당 등반 기록은 로그북에 남고 미매핑 항목으로 집계됩니다. 누락되었거나 유효하지 않은 좌표는 별도로 집계되며, 0,0 위치로 이동되지 않습니다. 실제 좌표가 0,0인 정상적인 위치는 유효한 것으로 처리됩니다. 캐시된 암장 좌표는 대략적인 위치일 수 있습니다. 날씨 대체 좌표는 지도 좌표와 별도로 확인되며 이 마커의 위치를 이동시키지 않습니다. 자세한 내용은 [날씨](/docs/weather)를 참고하세요.

The MapLibre map uses a bundled Natural Earth basemap. Map data stays on your instance. 기존의 전체 앱 인증이 그대로 적용됩니다. The mapped places table lists exact counts and logbook links, even when your browser cannot display the interactive map.

지도 아래에서 암장을 펼쳐 섹터를 살펴보고 해당 로그북 링크를 열 수 있습니다. 이 목록에는 지도 필터와 무관하게 기록된 모든 등반이 포함됩니다. 캐시된 상위 계층 체인이 있는 경우 중첩된 섹터가 표시되며, 그렇지 않으면 루트의 직속 상위 섹터를 사용합니다. 방문 시점의 캐시된 날씨 정보가 있는 경우 함께 표시됩니다.
