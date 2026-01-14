import ApplyJobForm from "@/components/Forms/ApplyJobForm";
import { Card, CardContent } from "@/components/shadcnui/card";

const page = () => {
  return (
    <section className="grid place-items-center">
      <Card className="w-lg">
        <CardContent>
          <ApplyJobForm />
        </CardContent>
      </Card>
    </section>
  );
};

export default page;
