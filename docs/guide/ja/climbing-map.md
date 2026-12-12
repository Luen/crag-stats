# クライミングマップ

「マップとセクター」ページには、あなたが世界中で登った場所が表示されます。光るマーカーは、リピート完登を含む記録された完登数に応じて大きくなり、数が多くなるほど強力に発光します。カウント数はユニークなルート数とは異なります。数値テーブルには両方の指標が一覧表示されます。

Select **Heatmap** to see where your filtered ascents are concentrated. Warmer colours show areas with more ascents nearby. Select **Places** to return to the markers. Both views keep the same zoom and position.

Nearby places form clusters at lower zoom levels. ズームインして分離するか、マーカーを選択して個々の場所や正確な件数を表示します。 Drag to pan, use two fingers to pan on touchscreens, or use the map's navigation buttons. **Fit places** frames your filtered locations using the shortest longitude arc, including across the international date line.

Filter by date range, style, and venue (indoor, outdoor, or all). 日付範囲には開始日と終了日の両方が含まれます。日付範囲が設定されている場合、不完全な日付データはスキップされます。スタイルは、ログブックと同様に、登攀スタイルまたはルートスタイルのいずれかに一致します。各場所は、並べ替え、ページ送り、フォーム送信を行っても保持される、フィルター済みの正確なログブッククエリにリンクしています。クラスターは、誤解を招く結合名フィルターを作成するのではなく、それを構成する場所を一覧表示します。

安定したプロバイダーエリアIDにより、名前が変更されたエリアをまとめて保持し、同名の岩場を分離して管理します。エリアIDがない場合、グループ化にはプロバイダー、正規化された国／名称、および端数処理された座標が使用されます。無名の場所はルート識別情報にフォールバックされます。 「To be deleted」という名前の上流の保留エリアは、マップ上の場所や岩場リストから除外されます。その完登記録はログブックに残り、未マッピングとしてカウントされます。欠損または無効な座標は個別にカウントされ、0,0 の位置に移動されることはありません。 0,0 に実在する正規の位置は引き続き有効です。キャッシュされた岩場の座標はおおよその値である場合があります。天気データのフォールバック処理はマップ座標とは別に解決され、これらのマーカーを移動させることはありません。[天気](/docs/weather) を参照してください。

The MapLibre map uses a bundled Natural Earth basemap. Map data stays on your instance. アプリ全体の既存の認証設定が適用されます。 The mapped places table lists exact counts and logbook links, even when your browser cannot display the interactive map.

マップの下で岩場を展開すると、そのセクターを閲覧し、ログブックへのリンクを開くことができます。このリストには、マップのフィルターにかかわらず、記録されたすべてのクライミングが含まれます。キャッシュされた階層構造によってネストされたセクターが提供されます。それ以外の場合、ルートは直近の親セクターを使用します。利用可能な場合、キャッシュされた訪問時の天気が表示されます。
