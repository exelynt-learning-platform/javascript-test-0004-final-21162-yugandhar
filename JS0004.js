class JavaScriptTest {

    static main() {

        const n = 4;
        const size = 2 * n - 1;

        for (let i = 0; i < size; i++) {

            let line = "";

            for (let j = 0; j < size; j++) {

                let top = i;
                let bottom = size - 1 - i;
                let left = j;
                let right = size - 1 - j;

                let min = Math.min(top, bottom, left, right);

                line += (n - min) + " ";
            }

            console.log(line.trim());
        }
    }
}

JavaScriptTest.main();