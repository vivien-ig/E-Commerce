function xmlLoad() {
            
            let xhr = new XMLHttpRequest();
            xhr.open('GET', 'https://dummyjson.com/products?limit=10');
            xhr.send();

            xhr.onload = function () {
                if (xhr.status != 200) {
                    alert(`Error ${xhr.status}: ${xhr.statusText}`);
                } else {
                    document.getElementById("output").innerText = xhr.response;
                    alert(`Done, got ${xhr.response.length} bytes`);
                }
            }

            xhr.onprogress = function (event) {
                if (event.lengthComputable) {
                    alert(`Received ${event.loaded} of ${event.total} bytes`);
                } else {
                    alert(`Received ${event.loaded} bytes`);
                }
            }
        }
        function jqueryLoad() {
            $.ajax({
                url: 'https://dummyjson.com/products?limit=10',
                method: 'GET',
                beforeSend: function () {
                    $("#output").text("Loading...")
                },
                success: function (data) {
                    $("#output").text(JSON.stringify(data, null, 2));
                },
                error: function (xhr, status, error) {
                    $("#output").text(`Error ${xhr.status}: ${error}`)
                }
            })
        }