# Шпаргалка к устному ответу

Короткие формулы по 32 билетам. Выводы лежат в самих билетах. Здесь только то, что пишут на доске.

## Дифференциальные уравнения

Задача Коши порядка $n$: $n$ начальных условий $y(x_0), \ldots, y^{(n-1)}(x_0)$.

Разделённые: $\int f_1(x)\,dx + \int f_2(y)\,dy = C$.

Однородное $y' = f(y/x)$: подстановка $y = ux$.

Линейное $y' + p y = q$:

$$
y = e^{-\int p\,dx}\left(C + \int q e^{\int p\,dx}\,dx\right).
$$

Бернулли $y' + py = q y^n$: $z = y^{1-n}$, не забыть $y = 0$ при $n > 0$.

Понижение порядка: нет $y$ — ставят $p(x) = y'$; нет $x$ — ставят $p(y)$ и $y'' = p\,dp/dy$.

Вронскиан $W = y_1 y_2' - y_2 y_1'$. Независимость решений равносильна $W \neq 0$.

Лиувилль, если известно $y_1$:

$$
y_2 = y_1 \int \frac{e^{-\int p_1\,dx}}{y_1^2}\,dx, \qquad y = C_1 y_1 + C_2 y_2.
$$

Постоянные коэффициенты, $k^2 + a_1 k + a_2 = 0$:

- два корня: $C_1 e^{k_1 x} + C_2 e^{k_2 x}$;
- кратный корень $k$: $(C_1 + C_2 x)e^{kx}$;
- $\alpha \pm i\beta$: $e^{\alpha x}(C_1\cos\beta x + C_2\sin\beta x)$.

Неоднородное: $y = z_{\text{однор}} + u_{\text{частн}}$.

Лагранж: $C_1' y_1 + C_2' y_2 = 0$, $C_1' y_1' + C_2' y_2' = f$.

Специальная правая часть $e^{ax}(P\cos\beta x + Q\sin\beta x)$: множитель $x^r$, где $r$ — кратность корня $a + i\beta$.

## Комплексные числа

$$
z = x + iy = r(\cos\varphi + i\sin\varphi) = re^{i\varphi}, \quad r = \sqrt{x^2 + y^2}.
$$

Муавр: $z^n = r^n(\cos n\varphi + i\sin n\varphi)$.

Корень, $k = 0, \ldots, n-1$:

$$
\sqrt[n]{r}\left(\cos\frac{\varphi + 2\pi k}{n} + i\sin\frac{\varphi + 2\pi k}{n}\right).
$$

Эйлер: $e^{i\varphi} = \cos\varphi + i\sin\varphi$.

## Ряды

Сходимость: есть конечный $\lim S_n$. Необходимо $a_n \to 0$.

Геометрическая: $\sum q^n = 1/(1-q)$ при $|q| < 1$.

Гармонический $\sum 1/n$ расходится. Дирихле $\sum 1/n^p$ сходится только при $p > 1$.

Даламбер: $\lim a_{n+1}/a_n = l$. Корень: $\lim \sqrt[n]{a_n} = l$. При $l < 1$ сходится, при $l > 1$ расходится, при $l = 1$ молчит.

Интегральный признак: ряд и $\int_1^{\infty} f$ вместе, если $f$ убывает.

Лейбниц: $a_n \downarrow 0$ влечёт сходимость $\sum (-1)^{n-1} a_n$, и $|R_n| \le a_{n+1}$.

Абсолютно: сошёлся ряд модулей. Условно: сам сошёлся, модули нет. Из абсолютной сходимости следует сходимость.

Радиус: $R = \lim |c_n/c_{n+1}|$. Концы отдельно.

$$
e^{x} = \sum \frac{x^n}{n!}, \quad
\sin x = \sum \frac{(-1)^m x^{2m+1}}{(2m+1)!}, \quad
\cos x = \sum \frac{(-1)^m x^{2m}}{(2m)!}.
$$

$$
\ln(1+x) = \sum_{n=1}^{\infty} (-1)^{n-1}\frac{x^n}{n}, \quad -1 < x \le 1.
$$

$$
(1+x)^{\alpha} = \sum \binom{\alpha}{n} x^n, \quad |x| < 1.
$$

## Функции нескольких переменных

$$
dz = f_x\,dx + f_y\,dy, \qquad \frac{dz}{dx} = f_x + f_y y', \qquad y' = -\frac{F_x}{F_y}.
$$

$$
d^2 z = f_{xx}\,dx^2 + 2f_{xy}\,dx\,dy + f_{yy}\,dy^2.
$$

Шварц: $f_{xy} = f_{yx}$, если смешанные непрерывны.

Экстремум: $f_x = f_y = 0$, затем $\Delta = f_{xx}f_{yy} - f_{xy}^2$. При $\Delta > 0$ смотрят знак $f_{xx}$. При $\Delta < 0$ седло.

Производная по направлению: $f_x\cos\alpha + f_y\cos\beta + f_z\cos\gamma$.

$$
\operatorname{grad} u = (u_x, u_y, u_z), \qquad \frac{\partial u}{\partial e} = \operatorname{grad} u \cdot \vec e, \qquad \max = |\operatorname{grad} u|.
$$

Касательная к $F = 0$:

$$
F_x(x-x_0) + F_y(y-y_0) + F_z(z-z_0) = 0.
$$

К графику $z = f(x, y)$:

$$
z - z_0 = f_x(x-x_0) + f_y(y-y_0).
$$
