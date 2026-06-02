// 恋愛ノベルゲームのシナリオデータ（デモ用）
const scenario = {
    start: {
        name: "謎のイケメン",
        text: "「おい、ずっと探したんだぞ。……急に目の前から消えたりして、俺がどれだけ心配したか分かっているのか？」",
        choices: [
            { text: "「ごめんなさい、迷子になって…」と俯く", nextRoute: "routeA" },
            { text: "「別に、あなたに関係ないでしょ」と強がる", nextRoute: "routeB" }
        ]
    },
    routeA: {
        name: "謎のイケメン",
        text: "「迷子？……ったく、お前は俺が隣にいないと何もできないんだな。ほら、もう離さないから手、出せよ」",
        choices: [
            { text: "【胸キュンルート】静かに手を握り返す", nextRoute: "clearA" },
            { text: "恥ずかしくて走って逃げる", nextRoute: "routeC" }
        ]
    },
    routeB: {
        name: "謎のイケメン",
        text: "「関係ない、か……。なら、関係あるようにしてやるよ。今更そんな生意気な口叩いても、もう遅いからな？」",
        choices: [
            { text: "【胸キュンルート】強引な態度にドキッとする", nextRoute: "clearB" }
        ]
    },
    routeC: {
        name: "謎のイケメン",
        text: "「あ、こら！待て！……はぁ、本当に目が離せない奴。でも、そういう必死なところも嫌いじゃないけどな」",
        choices: [
            { text: "【エンド】これにてデモ終了", nextRoute: "end" }
        ]
    },
    clearA: {
        name: "謎のイケメン",
        text: "「……手がめちゃくちゃ熱いんだけど。お前、顔真っ赤だぞ？ 諦めて俺に一生甘やかされとけ」",
        choices: [
            { text: "【ゲームクリア】ハッピーエンド", nextRoute: "end" }
        ]
    },
    clearB: {
        name: "謎のイケメン",
        text: "「顔、近いな……。お前が俺以外の男を見てたら、どうなってたか分かんないから。覚悟しとけよ？」",
        choices: [
            { text: "【ゲームクリア】過保護ヤンデレエンド", nextRoute: "end" }
        ]
    },
    end: {
        name: "システム",
        text: "恋愛シミュレーションのデモプレイが終了しました。クリックすると最初に戻ります。",
        choices: []
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const textWindow = document.getElementById('textWindow');
    const nameBox = document.getElementById('nameBox');
    const textContent = document.getElementById('textContent');
    const choicesBox = document.getElementById('choicesBox');

    let currentRoute = null;

    function updateScreen(routeKey) {
        currentRoute = routeKey;
        const data = scenario[routeKey];

        nameBox.innerText = data.name;
        textContent.innerText = data.text;

        choicesBox.innerHTML = '';
        if (data.choices && data.choices.length > 0) {
            data.choices.forEach(choice => {
                const button = document.createElement('button');
                button.className = 'choice-btn';
                button.innerText = choice.text;
                button.addEventListener('click', (e) => {
                    e.stopPropagation();
                    updateScreen(choice.nextRoute);
                });
                choicesBox.appendChild(button);
            });
        }
    }

    textWindow.addEventListener('click', () => {
        if (currentRoute === null || currentRoute === 'end') {
            updateScreen('start');
        }
    });
});
