import React from "react";

function Card({ artno = "00", price = 'Not for sale', imageURL = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAAA8FBMVEX////S3P0FKnWTsvTbS4YAJXMAE206T4q6wdQpRobM0uAAKHQAF27i6P4AF2zW3/+grdXx9P4AG2wLM3x6md319/uuveW0yPjq7/0AH27I1vuWtfeNrvNwjc+qwffZPn/yxNYADWvlfKbusMjhbZzWps/0y9veWZDZOn0AAGn98fYACmvP1ePgZpfdUYv54+z32eWOm7pOYZUfPoJ/jrOhrMfmiq7spcHqm7vUv+XnjbDxu9D53+ldbZtwfaWtts08WZxQbrJde7+Gl8VyhLZbcKfXl8PTz/PYf7Daa6DWsNnXjrzUuuGEn9qxx/nl6/3Z6yiFAAAIBklEQVR4nO2daXuaShSA3UATiFYS25LYENSqcRe3NIlJuuT2prdN/v+/uejMsAgowoxMn+e8n9qIAy9zZmHAQyoFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQOR4/GPmjw5E3HsbHlYP5FZaiXlRU4ZCoalHXl4WD+D1OdDWTDKo+eWTu18vrQkJ+KwQ932MrOFOSqj+CWpyxFJx2pYQFMxlJn7ITfHAIrhq/EkyRLoqiSrbiAyvBadfSU4Snr98+beEdXb7/eBZEqwNgVYuza3ISlaez7MU2sq8l6qTfGZZjl0lb7Ck4TtTJmemwlep5mj6l0vsjBZ9jmUWPmse9qPqU3eGXzV4wEFw5pp+L6DSrefqCMxELft3pl61+KLFRTJd+4FqUqcdpZSLgGtwtyCZIseIzUhROac9SH1EVSpPdfmaQsqrCFXl0qkXa8zcDtUL1LEwVMgtSk9J71BQFyi2xLKJiw8RoNssuSFeKz+hkyx+pGhbEPaowy1LQrESZRZhO1+1bOrWb2mUw528nLLAcJ+t4UuhObFAzFKyRwmxqwZOPMtVdEz5alfhjfTCqQbX4o3UHpn5zGAbHEZvVBtvwe3F9uidUi0ejofopjGGJ6p4tbMN3RdRkaJZeOUWhfxbG8ITmnm1sQ9TVSBmasbKXId1e3MJhKCZsyKaj4cmQ4n6d8GPIqKMBw5jsY8ioK+XIkFFXypGh2ZV2OrH25v91fgwro1ou17/zK2Z4N681avP6cMuuOotWbnDr48iP4Y2WM2nfegoZznPa6jNN02r3QXsattabDLwb8GJY+mctaCpu1mJdw5+sJRf+O+oM8BZ9Xg1LXyyNlruIW9tv7Tj33VGNbKVdcWqY7lsObVdbunELmgreME6lrqyttBs+Da0YXRmOnIfezm3Srnt3M7A/rvFp+NNp0HQUYB265miNng7TWdENLg1L/zoOUXMY3uG/a/3FVb1B/rPZ2wydkcyloaOb2TCsuZzqeLPN/rLGv+FLzt+wg/9COpcFUtHcI3/T1RnxaFj6rAUYjrARaXh41HPWskk/x7thupULMMS1Y0dlA23hmhTUNd4NyUihzfubhniYsw8atUvNOV5Ys5mbzY25MbRGik4kQyym3TR5NSQjhTkZaUUwJCPFoOPZmBNDa6QYdCIZkvGk7t2YF0M8UmifU9iwvY9hE8/qWj4b82FY+kVG8XQliiEeKdpX1vyHN0MyUmi/0uUIhmRW10jxamgN9i+rlSjPeL7LsEPOz8g25Oza4qd1af7y8oI7jVxjQeYwuwwXZLCvmeCAHdy6ZzzJGpb+27y+RQatTijDjt+Xc9rGBWSihj99D9Feqthh6Ln+J193zcyTNCz9DjhEslazw7ARdIKueDFMfwkybIQyrAV827VKkHBP0/JXbC9CGd55F3HWDFzLHMn2NF/6mgMSZNYVL74+tNcX++4ovPH5ttlPjVzHkPB4mP792QYfob14f48n5STqsLG9Gje8uiNczXGAjzYEkp7TOB+oQYNj27Ewj4dLMnqQq3nfOzD4StizYpy0oZOcx5AseA+a5lE1Sav1TFv+YsN7q20O+gPy73bTd19/p2Fq7u1sNf8qJFM4rg1xO3TOSDotj2Eu4C4iqkPvbQ2ODMnFsKuEe08V+seo2dGuR0fPzTmuDNdTnM1DvHfNCrTByH9PKbT0rXF7/xAr9gc1TxV1ao65QG3bje6bQX/hHUh4Mgx68Ov+tqVpbU1rzYMrMBi+DAOfqRmOmqNt1bcFvgxZPETLmeEbxZ1jODNk8HAbZ4YMHjLlzZD+83u8GdLva7gzpF6J3BlSr0T+DGlXIn+GtJ9o59CQciUe2DD7er6bj2WanBzYMARVVr/o5sYwm2Xza1meDNlUIk+G1UsWlciTIaPsETwZMolTvgyrr/TjlC9DM06pK3JmyCBOWRqqZ3sLmv0pdUXavwOeTfSuSJLvbMkMFYhMG5KGR+zqEwpJXKbXQkaKl+FLooxdbka4jp1ZoSLGs2ONJMeN1V53914SpRs3Y9SxnrTCDvRjMAxnKMliFBQ1DEqksmWJpqF02uv1jvfnz1kY/kQo2jwelKaGmmG0b79uT82HE/RdRiucC8PzaphZz4dohXNheBLKMOKiHBeGqTAz9YuIZVMyRCO+JEWcOaR3V2I14tIxvhqIPeK/oZSeatT7gZe7FKsR+5lUBU3A9biGZV2KVU5lh2L1Iuq8sofOvRz3XiyOhRipJj9Ugx2rUfvRFMnkKGUiF0AwUJavZfQS3l5NE1+ylzGeaFiiFHLx0yeOUeqwyA1xRcU/Cd9bnAufsrAOruI4RhmIHsqYKMcviS5jnD0x7mCRIsnopAyjFF4RKaP+gUriPRSmGYVZEu1IPKCxgkKQmmcLL4yITLO978kMX9QJVCJrKuNLxMO8eyEMBZwSukgnwydJkizJ7F+9EA4iSC1dcgHNazKSzkeHOraOh9opn+Jc3pLI+u0SIejlyQKnTLHzM/Ayc0boGsm2xoLRJcn1FZpJaCt5opgRRH05nj0WDs/jbGyIovUGEeWI6lNXFUPOWKiKHG3pLSay8wUpxTztx8qWOk/L+5K+pP+g9ayY9CtmbBi9bKZnJPqaIBtBN1h16YWjrpJ0rEpK94jlzKM3Fa7FA7+uy/HiLkW8FqbMh+Te43Rp5JPAWE4fk59xAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACQLP8DrTKO3/E88EwAAAAASUVORK5CYII=' }) {

    return (
        <div className="w-60 flex flex-col rounded-xl bg-black min-h-[19rem] m-5">
            <div>
                <img
                    src={imageURL}
                    alt="test"
                    className="object-cover object-center rounded-t-xl"
                />
            </div>
            <div className="flex flex-col py-3 px-3 pb-10">
                <div className="flex justify-between ">
                    <h3 className="font-bold">Art NO:</h3>
                    <h3>Price</h3>
                </div>
                <div className="flex  justify-between">
                    <p>#{artno}</p>
                    <p>{price}</p>
                </div>
            </div>
        </div>
    )
}

export default Card